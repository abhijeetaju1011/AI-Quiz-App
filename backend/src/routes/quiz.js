const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { generateQuizQuestions } = require('../config/gemini');
const Quiz = require('../models/Quiz');
const Result = require('../models/Result');

// @route POST /api/quiz/generate
// @desc Generate quiz using Gemini API
router.post('/generate', auth, async (req, res) => {
    try {
        const { topic, difficulty, numberOfQuestions } = req.body;

        if (!topic || !difficulty || !numberOfQuestions) {
            return res.status(400).json({ 
                message: 'Topic, difficulty, and number of questions are required' 
            });
        }

        // Generate questions
        const questions = await generateQuizQuestions(topic, difficulty, numberOfQuestions);

        // Save quiz to database
        const quiz = new Quiz({
            topic,
            difficulty,
            totalQuestions: numberOfQuestions,
            questions,
            createdBy: req.user._id
        });

        await quiz.save();

        res.status(201).json({
            message: 'Quiz generated successfully',
            quizId: quiz._id,
            questions: quiz.questions.map(q => ({
                question: q.question,
                options: q.options,
                correctAnswer: q.correctAnswer,
                explanation: q.explanation
            })),
            totalQuestions: quiz.totalQuestions
        });
    } catch (error) {
        console.error('Quiz generation error:', error);
        res.status(500).json({ 
            message: error.message || 'Failed to generate quiz' 
        });
    }
});

// @route GET /api/quiz/:id
// @desc Get quiz by ID
router.get('/:id', auth, async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        res.json({
            quizId: quiz._id,
            topic: quiz.topic,
            difficulty: quiz.difficulty,
            totalQuestions: quiz.totalQuestions,
            questions: quiz.questions.map(q => ({
                question: q.question,
                options: q.options,
                correctAnswer: q.correctAnswer,
                explanation: q.explanation
            }))
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route POST /api/quiz/submit
// @desc Submit quiz results
router.post('/submit', auth, async (req, res) => {
    try {
        const { quizId, answers, timeTaken } = req.body;

        if (!quizId) {
            return res.status(400).json({ message: 'Quiz ID is required' });
        }

        const quiz = await Quiz.findById(quizId);
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        let correct = 0;
        const detailedAnswers = [];

        quiz.questions.forEach((q, index) => {
            const userAnswer = answers && answers[index] ? answers[index] : '';
            const isCorrect = userAnswer === q.correctAnswer;
            if (isCorrect) correct++;

            detailedAnswers.push({
                question: q.question,
                userAnswer,
                correctAnswer: q.correctAnswer,
                isCorrect,
                explanation: q.explanation
            });
        });

        const total = quiz.totalQuestions;
        const score = correct;
        const percentage = Math.round((correct / total) * 100);

        // Save result
        const result = new Result({
            user: req.user._id,
            quiz: quizId,
            topic: quiz.topic,
            difficulty: quiz.difficulty,
            totalQuestions: total,
            correctAnswers: correct,
            wrongAnswers: total - correct,
            score,
            percentage,
            answers: detailedAnswers,
            timeTaken: timeTaken || 0
        });

        await result.save();

        // Update user stats
        const user = req.user;
        user.totalQuizzes += 1;
        user.averageScore = Math.round(
            ((user.averageScore * (user.totalQuizzes - 1)) + percentage) / user.totalQuizzes
        );
        await user.save();

        res.status(201).json({
            message: 'Result saved successfully',
            result: {
                id: result._id,
                score,
                total,
                percentage,
                correct,
                wrong: total - correct,
                answers: detailedAnswers
            }
        });
    } catch (error) {
        console.error('Submit error:', error);
        res.status(500).json({ message: error.message || 'Server error' });
    }
});

// @route GET /api/quiz/history/me
// @desc Get user's quiz history
router.get('/history/me', auth, async (req, res) => {
    try {
        const results = await Result.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .limit(20);

        res.json({
            results: results.map(r => ({
                id: r._id,
                topic: r.topic,
                difficulty: r.difficulty,
                percentage: r.percentage,
                score: r.score,
                totalQuestions: r.totalQuestions,
                createdAt: r.createdAt
            }))
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route GET /api/quiz/leaderboard
// @desc Get leaderboard
router.get('/leaderboard', async (req, res) => {
    try {
        const users = await User.find()
            .select('name totalQuizzes averageScore')
            .sort({ averageScore: -1, totalQuizzes: -1 })
            .limit(10);

        res.json({
            leaderboard: users.map((user, index) => ({
                rank: index + 1,
                name: user.name,
                totalQuizzes: user.totalQuizzes,
                averageScore: user.averageScore
            }))
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;