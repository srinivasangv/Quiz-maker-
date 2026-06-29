const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
  questionIndex: { type: Number, required: true },
  selectedAnswer: { type: Number, default: null },
  correctAnswer: { type: Number, required: true },
  isCorrect: { type: Boolean, required: true },
}, { _id: false });

const resultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz',
    required: true,
  },
  score: {
    type: Number,
    required: true,
    min: 0,
  },
  totalQuestions: {
    type: Number,
    required: true,
  },
  answers: [answerSchema],
  timeTaken: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);
