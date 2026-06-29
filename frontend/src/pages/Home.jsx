import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-16 px-4"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white">
          Welcome to{' '}
          <span className="text-indigo-600 dark:text-indigo-400">AI Quiz</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Generate AI-powered quizzes on any topic. Test your knowledge and compete with others!
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {user ? (
            <Link
              to="/create-quiz"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg text-lg font-semibold transition-colors"
            >
              Create a Quiz
            </Link>
          ) : (
            <>
              <Link
                to="/register"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-6 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Login
              </Link>
            </>
          )}
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-4xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">AI Generated</h3>
          <p className="text-gray-600 dark:text-gray-400">Quizzes created using Google Gemini AI on any topic</p>
        </div>
        <div className="card text-center">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Track Progress</h3>
          <p className="text-gray-600 dark:text-gray-400">Monitor your performance with detailed analytics</p>
        </div>
        <div className="card text-center">
          <div className="text-4xl mb-4">🏆</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Leaderboard</h3>
          <p className="text-gray-600 dark:text-gray-400">Compete with others and see where you rank</p>
        </div>
      </section>
    </div>
  );
};

export default Home;