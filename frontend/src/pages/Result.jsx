import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Loading from '../components/Loading';
import jsPDF from 'jspdf';

const Result = () => {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await axios.get(`/quiz/result/${id}`);
        setResult(res.data.result);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching result:', err);
        setLoading(false);
      }
    };
    fetchResult();
  }, [id]);

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text('AI Quiz Result', 20, 20);
    doc.text(`Topic: ${result.topic}`, 20, 30);
    doc.text(`Score: ${result.score}/${result.totalQuestions} (${result.percentage}%)`, 20, 40);
    doc.save('quiz-result.pdf');
  };

  if (loading) return <Loading />;
  if (!result) return <div className="text-center py-10">Result not found</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="card text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Quiz Complete! 🎉</h2>
        <p className="text-gray-600 dark:text-gray-400">{result.topic} • {result.difficulty}</p>

        <div className="mt-4 flex justify-center items-center gap-8">
          <div>
            <p className="text-5xl font-bold text-indigo-600 dark:text-indigo-400">{result.percentage}%</p>
            <p className="text-gray-600 dark:text-gray-400">Score</p>
          </div>
          <div className="text-left">
            <p>✅ Correct: <span className="text-green-500 font-bold">{result.correctAnswers}</span></p>
            <p>❌ Wrong: <span className="text-red-500 font-bold">{result.wrongAnswers}</span></p>
            <p>📝 Total: <span className="font-bold">{result.totalQuestions}</span></p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Answers</h3>
          <button onClick={downloadPDF} className="btn-primary text-sm py-1 px-3">
            📄 Download PDF
          </button>
        </div>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {result.answers.map((ans, idx) => (
            <div key={idx} className={`p-3 rounded-lg ${ans.isCorrect ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
              <p className="font-medium">{idx + 1}. {ans.question}</p>
              <div className="text-sm mt-1">
                <span className={ans.isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                  Your answer: {ans.userAnswer || 'Not answered'}
                </span>
                {!ans.isCorrect && (
                  <span className="text-green-600 dark:text-green-400 ml-2">
                    Correct: {ans.correctAnswer}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{ans.explanation}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <Link to="/dashboard" className="btn-primary">Go to Dashboard</Link>
        <Link to="/create-quiz" className="btn-secondary">Create Another Quiz</Link>
      </div>
    </div>
  );
};

export default Result;