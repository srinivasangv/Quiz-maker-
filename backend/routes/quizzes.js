const express = require('express');
const router = express.Router();
const {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
  submitQuiz,
} = require('../controllers/quizController');
const { protect } = require('../middleware/auth');

router.get('/', getQuizzes);
router.get('/:id', getQuizById);
router.post('/create', protect, createQuiz);
router.post('/submit', protect, submitQuiz);
router.put('/:id', protect, updateQuiz);
router.delete('/:id', protect, deleteQuiz);

module.exports = router;
