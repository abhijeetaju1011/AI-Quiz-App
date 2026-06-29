import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 shadow-inner mt-auto transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            <Link to="/" className="text-indigo-600 dark:text-indigo-400 hover:underline">
              AI Quiz App
            </Link>
            . All rights reserved.
          </p>
          <p className="mt-1">
            Built with ❤️ using React, Node.js, and Gemini AI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;