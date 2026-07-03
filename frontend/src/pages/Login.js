import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Username:', username, 'Password:', password);
    
    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        username: username,
        password: password
      });
      
      if (response.data.success) {
        localStorage.setItem('userId', response.data.userId);
        localStorage.setItem('username', response.data.username);
        window.dispatchEvent(new Event('storage'));
        navigate('/');
      } else {
        alert('Invalid credentials');
      }
    } catch (err) {
      alert('Login failed. Please check credentials.');
    }
  };

  const features = [
    { icon: '📊', title: 'Track Progress', desc: 'Monitor development over time' },
    { icon: '🎮', title: 'Personalized Games', desc: 'Access custom learning activities' },
    { icon: '📈', title: 'Detailed Analytics', desc: 'View comprehensive reports' },
    { icon: '🤖', title: 'AI Support 24/7', desc: 'Get instant assistance anytime' }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <Link to="/" className="absolute top-6 left-6 text-gray-600 hover:text-primary transition flex items-center gap-2">
        <span className="text-2xl">←</span>
        <span className="font-semibold">Home</span>
      </Link>
      
      <div className="flex flex-col lg:flex-row max-w-6xl w-full gap-12 items-center">
        
        {/* LEFT SECTION */}
        <div className="flex-1 space-y-8">
          <div className="text-center lg:text-left">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full flex items-center justify-center text-4xl mx-auto lg:mx-0 mb-4">
              🧩
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">AutismCare AI</h1>
            <p className="text-xl text-gray-600">Welcome back!</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8 space-y-6">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4 hover:bg-gray-50 p-3 rounded-xl transition">
                <div className="text-3xl">{feature.icon}</div>
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex-1 w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-lg p-10">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-gray-600">Sign in to continue your journey</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="w-full rounded-xl bg-gray-100 px-4 py-3 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl bg-gray-100 px-4 py-3 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-400"
                  />
                  <span className="text-sm text-gray-700">Remember me</span>
                </label>
                <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-teal-400 text-white rounded-xl py-3 font-semibold hover:opacity-90 transition duration-300"
              >
                Sign In →
              </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="border border-gray-300 rounded-xl py-3 hover:bg-gray-50 transition font-medium text-gray-700">
                Google
              </button>
              <button className="border border-gray-300 rounded-xl py-3 hover:bg-gray-50 transition font-medium text-gray-700">
                Facebook
              </button>
            </div>

            <p className="text-center text-gray-600 mt-6">
              Don't have an account?{' '}
              <Link to="/register" className="text-blue-600 font-medium hover:underline">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
