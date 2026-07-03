import React from 'react';

const SolutionSection = () => {
  const features = [
    {
      title: 'AI Screening',
      description: 'Advanced machine learning algorithms analyze responses for early detection',
      icon: '🤖',
      color: 'from-blue-100 to-blue-200'
    },
    {
      title: 'Personalized Plans',
      description: 'Customized learning paths based on individual strengths and needs',
      icon: '📊',
      color: 'from-teal-100 to-teal-200'
    },
    {
      title: 'Interactive Games',
      description: 'Engaging educational activities designed for cognitive development',
      icon: '🎮',
      color: 'from-purple-100 to-purple-200'
    },
    {
      title: 'Progress Tracking',
      description: 'Real-time monitoring and detailed analytics of child development',
      icon: '📈',
      color: 'from-green-100 to-green-200'
    },
    {
      title: 'Family Support',
      description: 'Resources and guidance for parents and caregivers throughout the journey',
      icon: '👨‍👩‍👧',
      color: 'from-pink-100 to-pink-200'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Solution
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Combining artificial intelligence with evidence-based practices for better outcomes
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-3xl mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
