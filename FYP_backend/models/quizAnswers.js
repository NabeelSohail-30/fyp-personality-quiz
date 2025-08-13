const mongoose = require('mongoose');

const quizAnswerSchema = new mongoose.Schema({
  userEmail: { type: String, required: true }, 
  answers: [
    {
      questionId: { type: String, required: true }, 
      question: { type: String, required: true },   
      selectedOption: { type: String, required: true }, 
    },
  ],
}, { timestamps: true });

const QuizAnswer = mongoose.model('QuizAnswer', quizAnswerSchema,'quiz_answers');

module.exports = QuizAnswer;
