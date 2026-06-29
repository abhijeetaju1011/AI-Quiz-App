import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import Loading from '../components/Loading';
import { FiBookOpen, FiAward, FiTrendingUp, FiClock } from 'react-icons/fi';

const Dashboard = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalQuizzes: 0,
    averageScore: 0,
    highestScore: 0,
    totalQuestions: 0,
  });

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get('/quiz/history/me');
        setHistory(res.data.results);
        
        if (res.data.results.length > 0) {
          const scores = res.data.results.map(r => r.percentage);
          const total = res.data.results.length;
          const avg = scores.reduce((a, b) => a + b, 0) / total;
          const highest = Math.max(...scores);
          const totalQ = res.data.results.reduce((a, r) => a + r.totalQuestions, 0);
          
          setStats({
            totalQuizzes: total,
            averageScore: Math.round(avg),
            highestScore: highest,
            totalQuestions: totalQ,
          });
        }
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Welcome back, {user?.name}! 👋
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <FiBookOpen className="text-3xl text-indigo-500 mx-auto mb-2" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Quizzes</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalQuizzes}</p>
        </div>
        <div className="card text-center">
          <FiTrendingUp className="text-3xl text-green-500 mx-auto mb-2" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Avg Score</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.averageScore}%</p>
        </div>
        <div className="card text-center">
          <FiAward className="text-3xl text-yellow-500 mx-auto mb-2" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Best Score</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.highestScore}%</p>
        </div>
        <div className="card text-center">
          <FiClock className="text-3xl text-blue-500 mx-auto mb-2" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Questions</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalQuestions}</p>
        </div>
      </div>

      {/* Quick Action */}
      <div className="card text-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Ready to learn?</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">Generate a new AI-powered quiz on any topic!</p>
        <Link to="/create-quiz" className="btn-primary inline-block">
          Create New Quiz
        </Link>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Recent Quizzes</h2>
          <div className="space-y-3">
            {history.map((result) => (
              <div key={result.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{result.topic}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {result.difficulty} • {result.totalQuestions} questions
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-lg ${
                    result.percentage >= 70 ? 'text-green-500' :
                    result.percentage >= 40 ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {result.percentage}%
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(result.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;