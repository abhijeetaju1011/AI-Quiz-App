# AI Quiz App

A modern web application that uses AI to generate personalized quizzes on any topic.

## 🚀 Features

- **AI Generated Quizzes** - Uses Google Gemini API to generate MCQ questions on any topic
- **User Authentication** - Secure login/register with JWT
- **Dashboard** - Track your performance and quiz history
- **Interactive Quiz** - Timer, progress bar, next/previous navigation
- **Detailed Results** - Score, explanations, and PDF download
- **Leaderboard** - Compete with other users
- **Dark/Light Mode** - Toggle between themes
- **Responsive** - Works on all devices

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Framer Motion
- Chart.js
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- Google Gemini AI API

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account
- Google Gemini API key

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in .env with your credentials
npm run dev