import React from 'react';
import Navbar from '../components/Navbar';

const About = () => {
  const values = [
    {
      title: 'Compassionate Care',
      description: 'We approach every family with empathy, understanding, and unwavering support.',
      icon: '💙'
    },
    {
      title: 'Privacy & Security',
      description: 'Your family\'s data is protected with enterprise-grade security measures.',
      icon: '🔒'
    },
    {
      title: 'Innovation',
      description: 'We leverage cutting-edge AI technology to provide the best possible outcomes.',
      icon: '🚀'
    },
    {
      title: 'Inclusive Community',
      description: 'We celebrate neurodiversity and create a welcoming space for all families.',
      icon: '🌈'
    },
    {
      title: 'Evidence-Based',
      description: 'Our methods are grounded in clinical research and validated practices.',
      icon: '📊'
    },
    {
      title: 'Goal-Oriented',
      description: 'We focus on measurable progress and celebrate every achievement.',
      icon: '🎯'
    }
  ];

  const steps = [
    {
      number: 1,
      title: 'Complete the Screening',
      description: 'Take our AI-powered autism screening questionnaire based on validated assessment tools.'
    },
    {
      number: 2,
      title: 'Receive Personalized Results',
      description: 'Get detailed insights into your child\'s development across multiple skill areas.'
    },
    {
      number: 3,
      title: 'Access Custom Learning Games',
      description: 'Engage with interactive games tailored to your child\'s unique needs and strengths.'
    },
    {
      number: 4,
      title: 'Track Progress Over Time',
      description: 'Monitor development with comprehensive analytics and milestone tracking.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <Navbar />
      
      {/* Header Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">About AutismCare AI</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We're on a mission to make autism screening and support accessible to every family, using the power of artificial intelligence and evidence-based practices.
          </p>
        </div>
      </section>

      {/* Mission Card Section */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center hover:shadow-xl transition-shadow duration-300">
            <div className="text-6xl mb-6">🧩</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              To empower families with early autism detection, personalized learning support, and continuous progress tracking — making a meaningful difference in the lives of children with autism spectrum disorder and their families.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full flex items-center justify-center text-3xl mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">How It Works</h2>
          <div className="space-y-6">
            {steps.map((step) => (
              <div 
                key={step.number}
                className="bg-white rounded-xl shadow-md p-8 flex items-start gap-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built by Experts Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl shadow-lg p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Built by Experts, For Families</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Our team includes clinical psychologists, special education experts, AI researchers, and parents of children with autism. We combine professional expertise with lived experience to create truly meaningful solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white px-6 py-3 rounded-full font-semibold text-gray-700 shadow-sm">
                Clinical Team
              </span>
              <span className="bg-white px-6 py-3 rounded-full font-semibold text-gray-700 shadow-sm">
                Tech Experts
              </span>
              <span className="bg-white px-6 py-3 rounded-full font-semibold text-gray-700 shadow-sm">
                Parent Advisors
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
