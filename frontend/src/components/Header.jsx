import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <nav className="container mx-auto max-w-6xl p-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-purple-gradient p-2 rounded-lg">
            <FaStar className="text-white text-2xl" />
          </div>
          <span className="text-2xl font-bold text-gray-800">Reviews<span className='text-purple-700'>&</span>RATE</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/signup" className="text-lg font-medium text-gray-600 hover:text-purple-700">
            SignUp
          </Link>
          <Link to="/login" className="text-lg font-medium text-gray-600 hover:text-purple-700">
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;