const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateQuizQuestions = async (topic, difficulty, numberOfQuestions) => {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const prompt = `Generate ${numberOfQuestions} multiple choice questions on the topic "${topic}" with ${difficulty} difficulty level. 
        
        Return ONLY valid JSON in this exact format:
        {
            "questions": [
                {
                    "question": "What is the capital of France?",
                    "options": ["London", "Paris", "Berlin", "Madrid"],
                    "correctAnswer": "Paris",
                    "explanation": "Paris is the capital of France."
                }
            ]
        }
        
        Make sure the questions are educational and accurate.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse the JSON response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            if (parsed.questions && Array.isArray(parsed.questions)) {
                return parsed.questions;
            }
        }

        // Fallback in case of parsing error
        throw new Error('Failed to parse Gemini response');

    } catch (error) {
        console.error('Gemini API Error:', error.message);
        throw new Error('Failed to generate quiz questions. Please try again.');
    }
};

module.exports = { generateQuizQuestions };