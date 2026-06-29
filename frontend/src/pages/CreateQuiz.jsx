import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Loading from '../components/Loading';

const CreateQuiz = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    topic: '',
    difficulty: 'Medium',
    numberOfQuestions: 10,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const difficulties = ['Easy', 'Medium', 'Hard'];
  const questionCounts = [5, 10, 20];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post('/quiz/generate', formData);
      const { quizId } = res.data;
      navigate(`/quiz/${quizId}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate quiz. Please try again.');
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white">Create a Quiz</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
          Enter a topic and let AI generate questions for you!
        </p>

        {error && (
          <div className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Topic
            </label>
            <input
              type="text"
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="e.g. Machine Learning, History, Science"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Difficulty
            </label>
            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              className="input-field"
            >
              {difficulties.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Number of Questions
            </label>
            <select
              name="numberOfQuestions"
              value={formData.numberOfQuestions}
              onChange={handleChange}
              className="input-field"
            >
              {questionCounts.map((q) => (
                <option key={q} value={q}>{q}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="w-full btn-primary py-3 text-lg">
            Generate Quiz 🤖
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateQuiz;