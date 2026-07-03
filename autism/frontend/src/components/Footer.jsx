import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1 - Brand Info */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-2xl mr-3">
                🧩
              </div>
              <span className="text-xl font-bold text-gray-900">AutismCare AI</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Empowering families with AI-powered autism screening and personalized learning support.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-600 hover:text-primary transition duration-300 cursor-pointer">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/screening" className="text-gray-600 hover:text-primary transition duration-300 cursor-pointer">
                  Screening
                </Link>
              </li>
              <li>
                <Link to="/games" className="text-gray-600 hover:text-primary transition duration-300 cursor-pointer">
                  Learning Games
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-600 hover:text-primary transition duration-300 cursor-pointer">
                  Progress Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Resources */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-600 hover:text-primary transition duration-300 cursor-pointer">
                  About Us
                </a>
              </li>
              <li>
                <a href="#help" className="text-gray-600 hover:text-primary transition duration-300 cursor-pointer">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#privacy" className="text-gray-600 hover:text-primary transition duration-300 cursor-pointer">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Get in Touch */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:support@autismcare.ai" className="text-gray-600 hover:text-primary transition duration-300 cursor-pointer">
                  support@autismcare.ai
                </a>
              </li>
              <li>
                <a href="#forum" className="text-gray-600 hover:text-primary transition duration-300 cursor-pointer">
                  Community Forum
                </a>
              </li>
              <li>
                <a href="#support" className="text-gray-600 hover:text-primary transition duration-300 cursor-pointer">
                  Parent Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider Line */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">
              Made with ❤️ for children and families
            </p>
            <p className="text-gray-600 text-sm">
              © 2026 AutismCare AI. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
