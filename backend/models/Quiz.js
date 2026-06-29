const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true },
}, { _id: false });

const questionSchema = new mongoose.Schema({
  question: { type: String, required: [true, 'Question text is required'] },
  options: {
    type: [String],
    validate: {
      validator: (v) => v.length === 4,
      message: 'Each question must have exactly 4 options',
    },
    required: true,
  },
  correctAnswer: {
    type: Number,
    required: [true, 'Correct answer index is required'],
    min: 0,
    max: 3,
  },
});

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Quiz title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters'],
  },
  description: {
    type: String,
    trim: true,
    default: '',
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['General', 'Science', 'Technology', 'History', 'Sports', 'Entertainment', 'Geography', 'Mathematics', 'Other'],
    default: 'General',
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium',
  },
  timeLimit: {
    type: Number,
    default: 10,
    min: [1, 'Time limit must be at least 1 minute'],
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  questions: {
    type: [questionSchema],
    validate: {
      validator: (v) => v.length >= 1,
      message: 'Quiz must have at least one question',
    },
  },
}, { timestamps: true });

module.exports = mongoose.model('Quiz', quizSchema);
