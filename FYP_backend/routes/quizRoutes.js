// In your backend (Express route)
const express = require('express');
const QuizAnswer = require('../models/quizAnswers'); 
const router = express.Router();

router.post('/submit-quiz', async (req, res) => {
  console.log("frontend hitted :",req.body);
  
  const { userEmail, answers } = req.body;  // Get userEmail and answers from the request body

  try {
    const newQuizAnswer = new QuizAnswer({
      userEmail, 
      answers: answers.map(answer => ({
        questionId: answer.questionId,
        question: answer.question,
        selectedOption: answer.selectedOption,
      })),
    });

    await newQuizAnswer.save();
    res.status(201).json({ success: true, message: 'Quiz answers saved successfully!' });
  } catch (error) {
    console.error("Error saving quiz answers:", error);
    res.status(500).json({ success: false, message: 'Failed to save quiz answers.' });
  }
});

module.exports = router;
