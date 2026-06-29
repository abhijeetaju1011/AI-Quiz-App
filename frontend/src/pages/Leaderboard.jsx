import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Loading from '../components/Loading';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get('/quiz/leaderboard');
        setLeaderboard(res.data.leaderboard);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching leaderboard:', err);
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) return <Loading />;

  const getMedal = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getMedalColor = (rank) => {
    if (rank === 1) return 'text-yellow-500';
    if (rank === 2) return 'text-gray-400';
    if (rank === 3) return 'text-orange-400';
    return 'text-gray-600 dark:text-gray-400';
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white">🏆 Leaderboard</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-6">Top performers</p>

        <div className="space-y-2">
          {leaderboard.map((user, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                <span className={`text-2xl font-bold ${getMedalColor(index + 1)} w-10 text-center`}>
                  {getMedal(index + 1)}
                </span>
                <span className="font-medium text-gray-900 dark:text-white">{user.name}</span>
              </div>
              <div className="text-right">
                <p className="font-bold text-indigo-600 dark:text-indigo-400">{user.averageScore}%</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{user.totalQuizzes} quizzes</p>
              </div>
            </div>
          ))}
        </div>

        {leaderboard.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">
            No data yet. Take a quiz to appear here!
          </p>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;