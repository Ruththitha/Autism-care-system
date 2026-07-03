import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

const questions = [
  "Does the child make eye contact during conversations?",
  "Does the child respond to their name when called?",
  "Does your child follow simple instructions?",
  "Does the child engage in pretend play?",
  "Does the child point to show interest in something?",
  "Does the child follow your gaze when you look at something?",
  "Does the child try to comfort others when upset?",
  "Does the child use gestures to communicate?",
  "Does the child have repetitive behaviors?",
  "Does the child have intense interests in specific topics?",
  "Is the child sensitive to sounds, textures, or lights?",
  "Does the child have difficulty with changes in routine?",
  "Does the child understand social cues?",
  "Does the child have delayed speech development?",
  "Does the child repeat words or phrases?",
  "Does the child have difficulty understanding emotions?",
  "Does the child prefer to play alone?",
  "Does the child have unusual body movements?",
  "Does the child have difficulty making friends?",
  "Does the child avoid physical contact?"
];

function Screening() {
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  React.useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('Please login first to access screening');
      navigate('/login');
    }
  }, [navigate]);

  const handleAnswer = (questionNum, value) => {
    setAnswers(prev => ({ ...prev, [questionNum]: value }));
  };

  const isAllAnswered = Object.keys(answers).length === 20;

  const handleSubmit = async () => {
    console.log('Answers:', answers);
    const answersArray = Array.from({ length: 20 }, (_, i) => answers[i + 1] === 'Yes' ? 1 : 0);
    
    try {
      const response = await axios.post('http://localhost:8080/api/screening/submit', {
        userId: parseInt(localStorage.getItem('userId')),
        answers: answersArray
      });
      localStorage.setItem('prediction', JSON.stringify(response.data));
      alert('Assessment submitted successfully!');
      navigate('/progress');
    } catch (error) {
      console.error('Error submitting screening:', error);
      alert('Error submitting screening. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navbar />
      <div className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Autism Screening Assessment</h1>
          <p className="text-xl text-gray-600 mb-2">Please answer the following questions about your child's behavior.</p>
          <p className="text-sm text-gray-500">This screening tool is based on validated developmental assessment guidelines.</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {questions.map((question, index) => {
            const questionNum = index + 1;
            return (
              <div key={questionNum} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition duration-300">
                <p className="text-lg font-semibold text-gray-900 mb-4">
                  <span className="text-blue-600">Q{questionNum}:</span> {question}
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => handleAnswer(questionNum, 'Yes')}
                    className={`flex-1 px-6 py-2 rounded-xl border-2 font-semibold transition ${
                      answers[questionNum] === 'Yes'
                        ? 'bg-blue-100 border-blue-500 text-blue-600'
                        : 'border-gray-300 text-gray-700 hover:border-blue-400'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => handleAnswer(questionNum, 'No')}
                    className={`flex-1 px-6 py-2 rounded-xl border-2 font-semibold transition ${
                      answers[questionNum] === 'No'
                        ? 'bg-blue-100 border-blue-500 text-blue-600'
                        : 'border-gray-300 text-gray-700 hover:border-blue-400'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto mt-12 text-center">
          <button
            onClick={handleSubmit}
            disabled={!isAllAnswered}
            className="bg-blue-600 text-white rounded-xl px-8 py-3 text-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Submit Assessment
          </button>
        </div>
      </div>
    </div>
  );
}

export default Screening;
