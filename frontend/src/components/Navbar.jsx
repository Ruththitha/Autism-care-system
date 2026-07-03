import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const user = localStorage.getItem('username');
    setIsLoggedIn(!!userId);
    setUsername(user || '');
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary">AutismCare AI</Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary transition">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-primary transition">About</Link>
            <Link to="/screening" className="text-gray-700 hover:text-primary transition">Screening</Link>
            <Link to="/games" className="text-gray-700 hover:text-primary transition">Games</Link>
            <Link to="/dashboard" className="text-gray-700 hover:text-primary transition">Dashboard</Link>
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-semibold">Hi, {username}</span>
                <button onClick={handleLogout} className="bg-red-500 text-white px-6 py-2 rounded-full hover:bg-red-600 transition">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="bg-primary text-white px-6 py-2 rounded-full hover:bg-blue-500 transition">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
