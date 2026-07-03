import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Line, Radar } from 'react-chartjs-2';
import jsPDF from 'jspdf';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const [performanceData, setPerformanceData] = useState([]);
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('Please login first to access dashboard');
      navigate('/login');
      return;
    }

    // Fetch activities
    axios.get('http://localhost:8080/api/learning/activities')
      .then(res => setActivities(res.data))
      .catch(err => {
        console.error('Activities error:', err);
        setActivities([
          { id: 1, name: 'Social Stories' },
          { id: 2, name: 'Emotion Recognition' },
          { id: 3, name: 'Turn Taking Game' },
          { id: 4, name: 'Conversation Builder' },
          { id: 5, name: 'Color Matching' },
          { id: 6, name: 'Shape Sorting' },
          { id: 7, name: 'Memory Cards' },
          { id: 8, name: 'Pattern Recognition' },
          { id: 9, name: 'Story Sequencing' }
        ]);
      });

    // Fetch performance
    axios.get(`http://localhost:8080/api/performance/user/${userId}`)
      .then(res => setPerformanceData(res.data))
      .catch(err => console.error('Performance error:', err));
  }, [navigate]);

  const getActivityName = (activityId) => {
    const activity = activities.find(a => a.id === activityId);
    return activity ? activity.name : `Activity #${activityId}`;
  };

  const lineChartData = {
    labels: performanceData.slice(-7).map((_, i) => `Day ${i + 1}`),
    datasets: [
      {
        label: 'Score Progress',
        data: performanceData.slice(-7).map(p => p.score),
        borderColor: 'rgb(96, 165, 250)',
        backgroundColor: 'rgba(96, 165, 250, 0.1)',
        tension: 0.4
      },
      {
        label: 'Accuracy',
        data: performanceData.slice(-7).map(p => p.accuracy),
        borderColor: 'rgb(94, 234, 212)',
        backgroundColor: 'rgba(94, 234, 212, 0.1)',
        tension: 0.4
      }
    ]
  };

  const radarChartData = {
    labels: ['Score', 'Accuracy', 'Completion Time', 'Consistency', 'Improvement'],
    datasets: [
      {
        label: 'Performance Metrics',
        data: [
          performanceData.length > 0 ? performanceData.reduce((a, b) => a + b.score, 0) / performanceData.length : 0,
          performanceData.length > 0 ? performanceData.reduce((a, b) => a + b.accuracy, 0) / performanceData.length : 0,
          75, 80, 85
        ],
        backgroundColor: 'rgba(96, 165, 250, 0.2)',
        borderColor: 'rgb(96, 165, 250)',
        borderWidth: 2
      }
    ]
  };

  const totalGames = performanceData.length;
  const avgScore = performanceData.length > 0 ? (performanceData.reduce((a, b) => a + b.score, 0) / performanceData.length).toFixed(1) : 0;
  const avgAccuracy = performanceData.length > 0 ? (performanceData.reduce((a, b) => a + b.accuracy, 0) / performanceData.length).toFixed(1) : 0;
  const totalTime = performanceData.length > 0 ? (performanceData.reduce((a, b) => a + b.completionTime, 0) / 60).toFixed(1) : 0;

  const downloadReport = () => {
    const username = localStorage.getItem('username') || 'User';
    const date = new Date().toLocaleDateString();
    const pdf = new jsPDF();
    
    // Header with gradient background
    pdf.setFillColor(96, 165, 250);
    pdf.rect(0, 0, 210, 40, 'F');
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(24);
    pdf.setFont('helvetica', 'bold');
    pdf.text('AutismCare AI', 105, 18, { align: 'center' });
    
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'normal');
    pdf.text('Performance Report', 105, 28, { align: 'center' });
    
    // User info box
    pdf.setTextColor(0, 0, 0);
    pdf.setFillColor(240, 249, 255);
    pdf.roundedRect(15, 50, 180, 20, 3, 3, 'F');
    
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'bold');
    pdf.text('User:', 20, 58);
    pdf.setFont('helvetica', 'normal');
    pdf.text(username, 35, 58);
    
    pdf.setFont('helvetica', 'bold');
    pdf.text('Generated:', 120, 58);
    pdf.setFont('helvetica', 'normal');
    pdf.text(date, 150, 58);
    
    // Summary section
    pdf.setFillColor(94, 234, 212);
    pdf.rect(15, 80, 180, 8, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(14);
    pdf.text('PERFORMANCE SUMMARY', 20, 86);
    
    // Stats boxes
    const stats = [
      { label: 'Total Games', value: totalGames, x: 20, color: [96, 165, 250] },
      { label: 'Avg Score', value: avgScore, x: 65, color: [251, 191, 36] },
      { label: 'Avg Accuracy', value: `${avgAccuracy}%`, x: 110, color: [34, 197, 94] },
      { label: 'Practice Time', value: `${totalTime}h`, x: 155, color: [168, 85, 247] }
    ];
    
    stats.forEach(stat => {
      pdf.setFillColor(...stat.color, 0.2);
      pdf.roundedRect(stat.x, 95, 40, 25, 2, 2, 'F');
      pdf.setDrawColor(...stat.color);
      pdf.setLineWidth(0.5);
      pdf.roundedRect(stat.x, 95, 40, 25, 2, 2, 'S');
      
      pdf.setFontSize(18);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(...stat.color);
      pdf.text(String(stat.value), stat.x + 20, 108, { align: 'center' });
      
      pdf.setFontSize(8);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(100, 100, 100);
      pdf.text(stat.label, stat.x + 20, 116, { align: 'center' });
    });
    
    // Activity History section
    pdf.setTextColor(0, 0, 0);
    pdf.setFillColor(94, 234, 212);
    pdf.rect(15, 130, 180, 8, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(14);
    pdf.text('ACTIVITY HISTORY', 20, 136);
    
    // Table header
    pdf.setFillColor(240, 240, 240);
    pdf.rect(15, 145, 180, 10, 'F');
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Activity', 20, 152);
    pdf.text('Score', 110, 152);
    pdf.text('Accuracy', 140, 152);
    pdf.text('Time', 175, 152);
    
    // Table rows
    pdf.setFont('helvetica', 'normal');
    let yPos = 162;
    performanceData.slice(-10).reverse().forEach((perf, idx) => {
      if (yPos > 270) {
        pdf.addPage();
        yPos = 20;
      }
      
      if (idx % 2 === 0) {
        pdf.setFillColor(250, 250, 250);
        pdf.rect(15, yPos - 6, 180, 10, 'F');
      }
      
      pdf.setTextColor(0, 0, 0);
      pdf.text(getActivityName(perf.activityId).substring(0, 25), 20, yPos);
      
      pdf.setTextColor(96, 165, 250);
      pdf.setFont('helvetica', 'bold');
      pdf.text(String(perf.score), 110, yPos);
      
      pdf.setTextColor(34, 197, 94);
      pdf.text(`${perf.accuracy.toFixed(1)}%`, 140, yPos);
      
      pdf.setTextColor(100, 100, 100);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`${perf.completionTime}s`, 175, yPos);
      
      yPos += 10;
    });
    
    // Footer
    pdf.setFontSize(8);
    pdf.setTextColor(150, 150, 150);
    pdf.text('Generated by AutismCare AI System', 105, 285, { align: 'center' });
    
    pdf.save(`AutismCare_Report_${username}_${date.replace(/\//g, '-')}.pdf`);
  };

  const stats = [
    { title: 'Total Games', value: totalGames, icon: '🎮' },
    { title: 'Avg Score', value: avgScore, icon: '⭐' },
    { title: 'Avg Accuracy', value: `${avgAccuracy}%`, icon: '🎯' },
    { title: 'Practice Time', value: `${totalTime}h`, icon: '⏱️' }
  ];

  const recentAchievements = [
    { title: 'First Game Complete', icon: '🎮', bg: 'bg-blue-100' },
    { title: 'High Score Achieved', icon: '⭐', bg: 'bg-teal-100' },
    { title: 'Perfect Accuracy', icon: '🎯', bg: 'bg-purple-100' },
    { title: '10 Games Milestone', icon: '🏆', bg: 'bg-green-100' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Learning Dashboard</h1>
            <p className="text-gray-600 mt-2">Track your learning activities and progress.</p>
          </div>
          <button onClick={downloadReport} className="bg-blue-600 text-white rounded-xl px-6 py-2 hover:bg-blue-700 transition">
            Download Report
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 mb-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {localStorage.getItem('username')?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{localStorage.getItem('username') || 'User'}'s Progress</h2>
                <div className="flex gap-3 mt-2">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">{totalGames} Games Played</span>
                  <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-semibold">{avgScore} Avg Score</span>
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">{avgAccuracy}% Accuracy</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-green-600">+{Math.round(avgAccuracy)}%</div>
              <p className="text-gray-600 text-sm mt-1">Overall Performance</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-5 text-center hover:shadow-lg transition duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                {stat.icon}
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Performance Overview</h2>
          <div style={{ height: '300px' }}>
            <Line data={lineChartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Skill Assessment</h2>
            <div style={{ height: '300px' }}>
              <Radar data={radarChartData} options={{ responsive: true, maintainAspectRatio: false }} />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Achievements</h2>
            <div className="space-y-4">
              {recentAchievements.map((achievement, index) => (
                <div key={index} className={`${achievement.bg} rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition duration-300`}>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl">
                    {achievement.icon}
                  </div>
                  <p className="text-lg font-semibold text-gray-900">{achievement.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity History</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Activity</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Score</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Accuracy</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Time</th>
                </tr>
              </thead>
              <tbody>
                {performanceData.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="py-8 text-center text-gray-500">
                      No game results yet. Play some games to see your progress!
                    </td>
                  </tr>
                ) : (
                  performanceData.slice(-10).reverse().map((perf, index) => (
                    <tr key={index} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50 transition`}>
                      <td className="py-3 px-4 font-medium text-gray-900">{getActivityName(perf.activityId)}</td>
                      <td className="py-3 px-4">
                        <span className="text-blue-600 font-semibold">{perf.score}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-green-600 font-semibold">{perf.accuracy.toFixed(1)}%</span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{perf.completionTime}s</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
