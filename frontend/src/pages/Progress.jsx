import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

function Progress() {
  const [prediction, setPrediction] = useState(null);
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('Please login first to access progress');
      navigate('/login');
      return;
    }
    
    const data = JSON.parse(localStorage.getItem('prediction'));
    setPrediction(data);
    
    if (data) {
      axios.get(`http://localhost:8080/api/learning/recommended/${data.result}`)
        .then(res => setActivities(res.data))
        .catch(err => console.error(err));
    }
  }, [navigate]);

  const getRiskColor = (result) => {
    switch(result) {
      case 'HIGH_RISK': return 'from-red-100 to-red-200 border-red-300';
      case 'MEDIUM_RISK': return 'from-yellow-100 to-yellow-200 border-yellow-300';
      default: return 'from-green-100 to-green-200 border-green-300';
    }
  };

  const startGame = (activity) => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('Please login first to play games');
      navigate('/login');
      return;
    }
    navigate(`/games?game=${activity.id}&name=${encodeURIComponent(activity.name)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navbar />
      <div className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h1 className="text-4xl font-bold text-primary mb-8">Diagnosis Support Dashboard</h1>
            
            {prediction && (
              <div className={`bg-gradient-to-br ${getRiskColor(prediction.result)} border-2 p-8 rounded-2xl mb-8`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Screening Results</h2>
                <div className="space-y-4">
                  <div>
                    <span className="text-gray-700 font-semibold">Risk Level: </span>
                    <span className="text-2xl font-bold text-gray-900">{prediction.result.replace('_', ' ')}</span>
                  </div>
                  <div>
                    <span className="text-gray-700 font-semibold">Risk Score: </span>
                    <span className="text-2xl font-bold text-gray-900">{prediction.riskScore}%</span>
                  </div>
                  <div className="pt-4 border-t-2 border-gray-300">
                    <span className="text-gray-700 font-semibold">Recommendation: </span>
                    <p className="text-lg text-gray-900 mt-2">{prediction.recommendation}</p>
                  </div>
                </div>
              </div>
            )}
            
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Recommended Learning Activities</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {activities.map(activity => (
                <div key={activity.id} className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 rounded-2xl border-2 border-primary/20 hover:border-primary hover:shadow-xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-primary mb-3">{activity.name}</h3>
                  <p className="text-gray-700 mb-4">{activity.description}</p>
                  <div className="flex gap-4 text-sm mb-4">
                    <span className="bg-white px-3 py-1 rounded-full font-semibold text-gray-700">
                      Level: {activity.difficultyLevel}
                    </span>
                    <span className="bg-white px-3 py-1 rounded-full font-semibold text-gray-700">
                      {activity.category}
                    </span>
                  </div>
                  <button 
                    onClick={() => startGame(activity)}
                    className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-blue-500 transition"
                  >
                    Play Now
                  </button>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => navigate('/games')}
              className="w-full mt-8 bg-primary text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-500 transition shadow-lg hover:shadow-xl"
            >
              Start Learning Games
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Progress;
