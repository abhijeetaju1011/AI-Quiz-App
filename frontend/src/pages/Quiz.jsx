import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Loading from '../components/Loading';

const Quiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`/quiz/${id}`);
        setQuiz(res.data);
        setTimeLeft(res.data.totalQuestions * 30);
        setLoading(false);
      } catch (err) {
        setError('Quiz not found');
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  const handleSelect = (option) => {
    setAnswers({ ...answers, [currentQuestion]: option });
  };

  const handleNext = () => {
    if (currentQuestion < quiz.totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    clearInterval(timerRef.current);
    const total = quiz.totalQuestions;
    const userAnswers = Array.from({ length: total }, (_, i) => answers[i] || '');
    const timeTaken = (quiz.totalQuestions * 30) - timeLeft;

    try {
      const res = await axios.post('/quiz/submit', {
        quizId: id,
        answers: userAnswers,
        timeTaken,
      });
      navigate(`/result/${res.data.result.id}`);
    } catch (err) {
      console.error('Error submitting quiz:', err);
    }
  };

  if (loading) return <Loading />;
  if (error) return <div className="text-center text-red-500 py-10">{error}</div>;

  const question = quiz.questions[currentQuestion];
  const total = quiz.totalQuestions;
  const progress = ((currentQuestion + 1) / total) * 100;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{quiz.topic}</h2>
          <div className={`text-lg font-bold ${timeLeft < 30 ? 'text-red-500' : 'text-gray-700 dark:text-gray-300'}`}>
            ⏱️ {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
          </div>
        </div>

        {/* Progress */}
        <div className="space-y-1">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>Question {currentQuestion + 1} of {total}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div className="bg-indigo-600 h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Question */}
        <div className="py-4">
          <p className="text-lg text-gray-900 dark:text-white font-medium">{question.question}</p>
        </div>

        {/* Options */}
        <div className="space-y-2">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(option)}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                answers[currentQuestion] === option
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-500'
                  : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4">
          <button
            onClick={handlePrev}
            disabled={currentQuestion === 0}
            className="btn-secondary disabled:opacity-50"
          >
            Previous
          </button>
          {currentQuestion === total - 1 ? (
            <button onClick={handleSubmit} className="btn-primary bg-green-600 hover:bg-green-700">
              Submit Quiz
            </button>
          ) : (
            <button onClick={handleNext} className="btn-primary">
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;