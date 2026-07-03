import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

function Games() {
  const [activities, setActivities] = useState([]);
  const [selectedGame, setSelectedGame] = useState(null);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [gameData, setGameData] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Try backend first, fallback to mock data
    axios.get('http://localhost:8080/api/learning/activities')
      .then(res => {
        setActivities(res.data);
        setLoading(false);
        
        // Check if we should auto-start a game from URL params
        const gameId = searchParams.get('game');
        const gameName = searchParams.get('name');
        if (gameId && gameName) {
          const activity = res.data.find(a => a.id === parseInt(gameId));
          if (activity) {
            setTimeout(() => startGame(activity), 500);
          }
        }
      })
      .catch(err => {
        console.error('Backend not available, using mock data:', err);
        // Mock data for testing
        const mockActivities = [
          { id: 1, name: 'Social Stories', description: 'Learn social interactions', recommendedFor: 'HIGH_RISK' },
          { id: 2, name: 'Emotion Recognition', description: 'Identify emotions', recommendedFor: 'HIGH_RISK' },
          { id: 3, name: 'Turn Taking Game', description: 'Practice turn-taking', recommendedFor: 'HIGH_RISK' },
          { id: 4, name: 'Conversation Builder', description: 'Build conversation skills', recommendedFor: 'HIGH_RISK' },
          { id: 5, name: 'Color Matching', description: 'Match colors', recommendedFor: 'HIGH_RISK' },
          { id: 6, name: 'Shape Sorting', description: 'Sort shapes', recommendedFor: 'HIGH_RISK' },
          { id: 7, name: 'Memory Cards', description: 'Memory game', recommendedFor: 'HIGH_RISK' },
          { id: 8, name: 'Pattern Recognition', description: 'Recognize patterns', recommendedFor: 'HIGH_RISK' },
          { id: 9, name: 'Story Sequencing', description: 'Sequence stories', recommendedFor: 'HIGH_RISK' }
        ];
        setActivities(mockActivities);
        setLoading(false);
        
        // Check if we should auto-start a game from URL params
        const gameId = searchParams.get('game');
        const gameName = searchParams.get('name');
        if (gameId && gameName) {
          const activity = mockActivities.find(a => a.id === parseInt(gameId));
          if (activity) {
            setTimeout(() => startGame(activity), 500);
          }
        }
      });
  }, [navigate, searchParams]);

  const getGameContent = (activityName) => {
    const games = {
      'Social Stories': {
        type: 'story',
        stories: [
          { text: 'When I meet someone, I say "Hello"', question: 'What do you say when you meet someone?', options: ['Hello', 'Goodbye', 'Nothing'], answer: 'Hello' },
          { text: 'When someone helps me, I say "Thank you"', question: 'What do you say when someone helps you?', options: ['Sorry', 'Thank you', 'Please'], answer: 'Thank you' },
          { text: 'When I want something, I say "Please"', question: 'What do you say when you want something?', options: ['Give me', 'Please', 'Now'], answer: 'Please' },
          { text: 'When I leave, I say "Goodbye"', question: 'What do you say when you leave?', options: ['Hello', 'Goodbye', 'Thanks'], answer: 'Goodbye' },
          { text: 'When I make a mistake, I say "Sorry"', question: 'What do you say when you make a mistake?', options: ['Sorry', 'Okay', 'Yes'], answer: 'Sorry' }
        ]
      },
      'Emotion Recognition': {
        type: 'emotion',
        questions: [
          { emoji: '😊', options: ['Happy', 'Sad', 'Angry'], answer: 'Happy' },
          { emoji: '😢', options: ['Happy', 'Sad', 'Excited'], answer: 'Sad' },
          { emoji: '😠', options: ['Calm', 'Angry', 'Happy'], answer: 'Angry' },
          { emoji: '😨', options: ['Brave', 'Scared', 'Happy'], answer: 'Scared' },
          { emoji: '😴', options: ['Awake', 'Tired', 'Excited'], answer: 'Tired' }
        ]
      },
      'Turn Taking Game': {
        type: 'sequence',
        rounds: [
          { pattern: ['🔴', '🔵'], next: ['🔴', '🔵', '🔴'], answer: '🔴' },
          { pattern: ['⭐', '❤️'], next: ['⭐', '❤️', '⭐'], answer: '❤️' },
          { pattern: ['🌙', '☀️'], next: ['🌙', '☀️', '🌙'], answer: '☀️' },
          { pattern: ['🍎', '🍌'], next: ['🍎', '🍌', '🍎'], answer: '🍌' },
          { pattern: ['🐶', '🐱'], next: ['🐶', '🐱', '🐶'], answer: '🐱' }
        ]
      },
      'Conversation Builder': {
        type: 'conversation',
        scenarios: [
          { prompt: 'Friend: "Hi! How are you?"', options: ['I am fine, thank you!', 'Go away', 'I don\'t know'], answer: 'I am fine, thank you!' },
          { prompt: 'Teacher: "What is your name?"', options: ['My name is...', 'Why?', 'Nothing'], answer: 'My name is...' },
          { prompt: 'Parent: "Did you finish homework?"', options: ['Yes, I did!', 'Maybe', 'I forgot'], answer: 'Yes, I did!' },
          { prompt: 'Friend: "Want to play?"', options: ['Yes, let\'s play!', 'No response', 'I\'m busy'], answer: 'Yes, let\'s play!' },
          { prompt: 'Someone: "Thank you!"', options: ['You\'re welcome!', 'Okay', 'Whatever'], answer: 'You\'re welcome!' }
        ]
      },
      'Color Matching': {
        type: 'matching',
        items: [
          { color: 'bg-red-500', name: 'Red', options: ['Red', 'Blue', 'Green'] },
          { color: 'bg-blue-500', name: 'Blue', options: ['Yellow', 'Blue', 'Red'] },
          { color: 'bg-green-500', name: 'Green', options: ['Green', 'Purple', 'Orange'] },
          { color: 'bg-yellow-500', name: 'Yellow', options: ['Pink', 'Yellow', 'Blue'] },
          { color: 'bg-purple-500', name: 'Purple', options: ['Red', 'Green', 'Purple'] }
        ]
      },
      'Shape Sorting': {
        type: 'shapes',
        items: [
          { shape: '⬤', name: 'Circle', options: ['Circle', 'Square', 'Triangle'] },
          { shape: '■', name: 'Square', options: ['Circle', 'Square', 'Star'] },
          { shape: '▲', name: 'Triangle', options: ['Triangle', 'Circle', 'Square'] },
          { shape: '⭐', name: 'Star', options: ['Heart', 'Star', 'Circle'] },
          { shape: '❤️', name: 'Heart', options: ['Star', 'Heart', 'Square'] }
        ]
      },
      'Memory Cards': {
        type: 'memory',
        cards: [
          { id: 1, symbol: '🍎', flipped: false, matched: false },
          { id: 2, symbol: '🍎', flipped: false, matched: false },
          { id: 3, symbol: '🌟', flipped: false, matched: false },
          { id: 4, symbol: '🌟', flipped: false, matched: false },
          { id: 5, symbol: '🎈', flipped: false, matched: false },
          { id: 6, symbol: '🎈', flipped: false, matched: false },
          { id: 7, symbol: '🎨', flipped: false, matched: false },
          { id: 8, symbol: '🎨', flipped: false, matched: false }
        ].sort(() => Math.random() - 0.5)
      },
      'Pattern Recognition': {
        type: 'pattern',
        patterns: [
          { sequence: ['🔴', '🔵', '🔴', '🔵', '?'], options: ['🔴', '🟢', '🔵'], answer: '🔴' },
          { sequence: ['⭐', '⭐', '❤️', '⭐', '⭐', '?'], options: ['⭐', '❤️', '🌙'], answer: '❤️' },
          { sequence: ['🍎', '🍌', '🍎', '🍌', '?'], options: ['🍎', '🍊', '🍌'], answer: '🍎' },
          { sequence: ['1', '2', '3', '1', '2', '?'], options: ['1', '3', '4'], answer: '3' },
          { sequence: ['A', 'B', 'A', 'B', '?'], options: ['A', 'C', 'B'], answer: 'A' }
        ]
      },
      'Story Sequencing': {
        type: 'sequence-story',
        stories: [
          { steps: ['Wake up', 'Brush teeth', 'Eat breakfast'], question: 'What comes first?', answer: 'Wake up' },
          { steps: ['Put on shoes', 'Put on socks', 'Go outside'], question: 'What comes before shoes?', answer: 'Put on socks' },
          { steps: ['Wash hands', 'Eat food', 'Clean up'], question: 'What do you do first?', answer: 'Wash hands' },
          { steps: ['Read book', 'Turn off light', 'Sleep'], question: 'What comes last?', answer: 'Sleep' },
          { steps: ['Get ingredients', 'Mix them', 'Bake'], question: 'What comes after mixing?', answer: 'Bake' }
        ]
      }
    };
    return games[activityName];
  };

  const startGame = (activity) => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('Please login first to play games');
      navigate('/login');
      return;
    }
    
    setSelectedGame(activity);
    setGameStarted(true);
    setScore(0);
    setCurrentQuestion(0);
    setCorrectAnswers(0);
    setStartTime(Date.now());
    const content = getGameContent(activity.name);
    setGameData(content);
    setFlippedCards([]);
    setMatchedPairs(0);
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setScore(score + 10);
      setCorrectAnswers(correctAnswers + 1);
    }
    
    const totalQuestions = gameData.stories?.length || gameData.questions?.length || gameData.rounds?.length || 
                          gameData.scenarios?.length || gameData.items?.length || gameData.patterns?.length || 5;
    
    if (currentQuestion + 1 < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      endGame();
    }
  };

  const handleCardClick = (cardId) => {
    if (flippedCards.length === 2) return;
    
    const card = gameData.cards.find(c => c.id === cardId);
    if (card.flipped || card.matched) return;
    
    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);
    
    // Update card state
    const updatedCards = gameData.cards.map(c => 
      c.id === cardId ? { ...c, flipped: true } : c
    );
    setGameData({ ...gameData, cards: updatedCards });
    
    if (newFlippedCards.length === 2) {
      const [firstId, secondId] = newFlippedCards;
      const firstCard = updatedCards.find(c => c.id === firstId);
      const secondCard = updatedCards.find(c => c.id === secondId);
      
      setTimeout(() => {
        if (firstCard.symbol === secondCard.symbol) {
          // Match found
          const matchedCards = updatedCards.map(c => 
            c.id === firstId || c.id === secondId ? { ...c, matched: true } : c
          );
          setGameData({ ...gameData, cards: matchedCards });
          setScore(score + 20);
          setCorrectAnswers(correctAnswers + 1);
          setMatchedPairs(matchedPairs + 1);
          
          if (matchedPairs + 1 === 4) { // All pairs matched
            setTimeout(() => endGame(), 1000);
          }
        } else {
          // No match, flip back
          const flippedBackCards = updatedCards.map(c => 
            c.id === firstId || c.id === secondId ? { ...c, flipped: false } : c
          );
          setGameData({ ...gameData, cards: flippedBackCards });
        }
        setFlippedCards([]);
      }, 1000);
    }
  };

  const endGame = async () => {
    const completionTime = Math.floor((Date.now() - startTime) / 1000);
    const totalQuestions = gameData.stories?.length || gameData.questions?.length || gameData.rounds?.length || 
                          gameData.scenarios?.length || gameData.items?.length || gameData.patterns?.length || 
                          (gameData.type === 'memory' ? 4 : 5); // 4 pairs for memory game
    const accuracy = gameData.type === 'memory' ? (matchedPairs / 4) * 100 : (correctAnswers / totalQuestions) * 100;

    const userId = localStorage.getItem('userId');
    
    if (userId) {
      const performance = {
        userId: parseInt(userId),
        activityId: selectedGame.id,
        score: score,
        completionTime: completionTime,
        accuracy: accuracy
      };

      try {
        await axios.post('http://localhost:8080/api/performance/save', performance);
        alert(`Game Complete!\nScore: ${score}\nAccuracy: ${accuracy.toFixed(1)}%\nTime: ${completionTime}s`);
      } catch (error) {
        console.error('Error saving performance:', error);
        alert(`Game Complete!\nScore: ${score}\nAccuracy: ${accuracy.toFixed(1)}%\nTime: ${completionTime}s\n\n(Performance not saved)`);
      }
    } else {
      alert(`Game Complete!\nScore: ${score}\nAccuracy: ${accuracy.toFixed(1)}%\nTime: ${completionTime}s\n\nLogin to save your progress!`);
    }
    
    setGameStarted(false);
    setSelectedGame(null);
    setGameData(null);
  };

  const renderGameContent = () => {
    if (!gameData) return null;

    if (gameData.type === 'story') {
      const story = gameData.stories[currentQuestion];
      return (
        <div className="space-y-6">
          <div className="bg-blue-100 p-6 rounded-xl">
            <p className="text-xl text-gray-800 mb-4">{story.text}</p>
          </div>
          <p className="text-lg font-semibold text-gray-900">{story.question}</p>
          <div className="grid gap-4">
            {story.options.map((option, idx) => (
              <button key={idx} onClick={() => handleAnswer(option === story.answer)}
                className="bg-white border-2 border-primary p-4 rounded-xl text-lg hover:bg-primary hover:text-white transition">
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (gameData.type === 'emotion') {
      const q = gameData.questions[currentQuestion];
      return (
        <div className="space-y-6">
          <div className="text-9xl text-center mb-8">{q.emoji}</div>
          <p className="text-xl font-semibold text-gray-900 text-center">How does this person feel?</p>
          <div className="grid gap-4">
            {q.options.map((option, idx) => (
              <button key={idx} onClick={() => handleAnswer(option === q.answer)}
                className="bg-white border-2 border-primary p-4 rounded-xl text-lg hover:bg-primary hover:text-white transition">
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (gameData.type === 'sequence') {
      const round = gameData.rounds[currentQuestion];
      return (
        <div className="space-y-6">
          <p className="text-xl font-semibold text-gray-900">What comes next in the pattern?</p>
          <div className="flex justify-center gap-4 text-6xl mb-8">
            {round.next.map((item, idx) => (
              <span key={idx}>{item}</span>
            ))}
            <span className="text-gray-400">?</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {round.pattern.map((option, idx) => (
              <button key={idx} onClick={() => handleAnswer(option === round.answer)}
                className="bg-white border-2 border-primary p-6 rounded-xl text-5xl hover:bg-primary transition">
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (gameData.type === 'conversation') {
      const scenario = gameData.scenarios[currentQuestion];
      return (
        <div className="space-y-6">
          <div className="bg-teal-100 p-6 rounded-xl">
            <p className="text-xl text-gray-800">{scenario.prompt}</p>
          </div>
          <p className="text-lg font-semibold text-gray-900">What is the best response?</p>
          <div className="grid gap-4">
            {scenario.options.map((option, idx) => (
              <button key={idx} onClick={() => handleAnswer(option === scenario.answer)}
                className="bg-white border-2 border-primary p-4 rounded-xl text-lg hover:bg-primary hover:text-white transition text-left">
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (gameData.type === 'matching') {
      const item = gameData.items[currentQuestion];
      return (
        <div className="space-y-6">
          <p className="text-xl font-semibold text-gray-900 text-center">What color is this?</p>
          <div className={`${item.color} w-48 h-48 rounded-2xl mx-auto shadow-xl`}></div>
          <div className="grid gap-4">
            {item.options.map((option, idx) => (
              <button key={idx} onClick={() => handleAnswer(option === item.name)}
                className="bg-white border-2 border-primary p-4 rounded-xl text-lg hover:bg-primary hover:text-white transition">
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (gameData.type === 'shapes') {
      const item = gameData.items[currentQuestion];
      return (
        <div className="space-y-6">
          <p className="text-xl font-semibold text-gray-900 text-center">What shape is this?</p>
          <div className="text-9xl text-center text-primary">{item.shape}</div>
          <div className="grid gap-4">
            {item.options.map((option, idx) => (
              <button key={idx} onClick={() => handleAnswer(option === item.name)}
                className="bg-white border-2 border-primary p-4 rounded-xl text-lg hover:bg-primary hover:text-white transition">
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (gameData.type === 'pattern') {
      const pattern = gameData.patterns[currentQuestion];
      return (
        <div className="space-y-6">
          <p className="text-xl font-semibold text-gray-900 text-center">Complete the pattern</p>
          <div className="flex justify-center gap-4 text-6xl mb-8">
            {pattern.sequence.map((item, idx) => (
              <span key={idx} className={item === '?' ? 'text-gray-400' : ''}>{item}</span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {pattern.options.map((option, idx) => (
              <button key={idx} onClick={() => handleAnswer(option === pattern.answer)}
                className="bg-white border-2 border-primary p-6 rounded-xl text-5xl hover:bg-primary transition">
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (gameData.type === 'memory') {
      return (
        <div className="space-y-6">
          <div className="text-center mb-6">
            <p className="text-xl font-semibold text-gray-900">Find the matching pairs!</p>
            <p className="text-lg text-gray-600">Matched: {matchedPairs}/4 pairs</p>
          </div>
          <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
            {gameData.cards.map((card) => (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`w-20 h-20 rounded-xl flex items-center justify-center text-3xl cursor-pointer transition-all duration-300 ${
                  card.flipped || card.matched
                    ? 'bg-white border-2 border-primary shadow-lg'
                    : 'bg-primary hover:bg-blue-500 shadow-md'
                }`}
              >
                {card.flipped || card.matched ? card.symbol : '?'}
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Click cards to flip them and find matching pairs</p>
          </div>
        </div>
      );
    }

    if (gameData.type === 'sequence-story') {
      const story = gameData.stories[currentQuestion];
      return (
        <div className="space-y-6">
          <p className="text-xl font-semibold text-gray-900 text-center">{story.question}</p>
          <div className="bg-blue-100 p-6 rounded-xl space-y-3">
            {story.steps.map((step, idx) => (
              <div key={idx} className="bg-white p-4 rounded-lg">
                <span className="font-bold text-primary">{idx + 1}.</span> {step}
              </div>
            ))}
          </div>
          <div className="grid gap-4">
            {story.steps.map((step, idx) => (
              <button key={idx} onClick={() => handleAnswer(step === story.answer)}
                className="bg-white border-2 border-primary p-4 rounded-xl text-lg hover:bg-primary hover:text-white transition">
                {step}
              </button>
            ))}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navbar />
      <div className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-4xl font-bold text-primary mb-8">Learning Games</h1>
            
            {loading ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">⏳</div>
                <p className="text-xl text-gray-600">Loading games...</p>
              </div>
            ) : !gameStarted ? (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Select a Game</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activities.map(activity => (
                    <div 
                      key={activity.id} 
                      onClick={() => startGame(activity)}
                      className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 rounded-2xl border-2 border-primary/20 hover:border-primary hover:shadow-xl transition-all duration-300 cursor-pointer"
                    >
                      <div className="text-5xl mb-4">🎮</div>
                      <h3 className="text-xl font-bold text-primary mb-3">{activity.name}</h3>
                      <p className="text-gray-700 mb-4">{activity.description}</p>
                      <button className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-blue-500 transition">
                        Play Now
                      </button>
                    </div>
                  ))}
                </div>
                {activities.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-xl text-gray-600">No games available. Please check backend connection.</p>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold text-gray-900">Playing: {selectedGame.name}</h2>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{gameData?.type === 'memory' ? `Pairs: ${matchedPairs}/4` : `Question ${currentQuestion + 1} / ${gameData?.stories?.length || gameData?.questions?.length || gameData?.rounds?.length || gameData?.scenarios?.length || gameData?.items?.length || gameData?.patterns?.length || 5}`}</p>
                    <p className="text-2xl font-bold text-primary">Score: {score}</p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-8 rounded-2xl mb-6">
                  {renderGameContent()}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Games;
