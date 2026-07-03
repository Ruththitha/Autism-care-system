import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('Please login first to access this feature');
      navigate('/login');
    } else {
      navigate(path);
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-teal-50 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-block bg-secondary/20 text-teal-700 px-4 py-2 rounded-full text-sm font-medium">
              AI-Powered Healthcare
            </span>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Transforming Autism Care with{' '}
              <span className="text-primary">AI Screening</span>
            </h1>
            
            <p className="text-xl text-gray-600">
              Early Detection, Personalized Learning, Continuous Progress.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => handleNavigation('/screening')}
                className="bg-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-500 transition shadow-lg hover:shadow-xl"
              >
                Start Screening
              </button>
              <button 
                onClick={() => handleNavigation('/games')}
                className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition"
              >
                Explore Learning Games
              </button>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-12 flex items-center justify-center">
              <div className="text-9xl">👶</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
