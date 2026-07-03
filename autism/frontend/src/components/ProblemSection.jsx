import React from 'react';

const ProblemSection = () => {
  const problems = [
    {
      title: 'Late Diagnosis',
      description: 'Average diagnosis happens at age 4, missing critical early intervention window',
      icon: '⏰'
    },
    {
      title: 'Limited Access',
      description: 'Long waitlists and limited specialists make screening difficult for families',
      icon: '🏥'
    },
    {
      title: 'Generic Support',
      description: "One-size-fits-all approaches don't address individual needs and strengths",
      icon: '📋'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            The Problem We're Solving
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Early detection and intervention are crucial for children with autism spectrum disorder
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-blue-50 to-teal-50 p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{problem.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{problem.title}</h3>
              <p className="text-gray-600">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
