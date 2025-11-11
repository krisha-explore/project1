const express = require('express');
const router = express.Router();
const ProgrammingQuestion = require('../model/programmingQuestion');

// GET all programming interview questions
router.get('/programming', async (req, res) => {
  try {
    const questions = await ProgrammingQuestion.find();
    res.json(questions);
  } catch (err) {
    console.error('❌ Error fetching programming questions:', err);
    res.status(500).json({ error: 'Failed to fetch programming questions' });
  }
});

// Optional: POST to add a new question
router.post('/programming', async (req, res) => {
  try {
    const question = new ProgrammingQuestion(req.body);
    await question.save();
    res.json({ message: 'Question added successfully', question });
  } catch (err) {
    console.error('❌ Error adding question:', err);
    res.status(500).json({ error: 'Failed to add question' });
  }
});

module.exports = router;
