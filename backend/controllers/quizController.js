const Quiz = require('../models/Quiz');
const Result = require('../models/Result');

// POST /api/quizzes/create
const createQuiz = async (req, res) => {
  try {
    const { title, description, category, difficulty, timeLimit, questions } = req.body;

    if (!title || !questions || questions.length === 0) {
      return res.status(400).json({ message: 'Title and at least one question are required' });
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.question || !q.options || q.options.length !== 4 || q.correctAnswer === undefined) {
        return res.status(400).json({ message: `Question ${i + 1} is incomplete` });
      }
      if (q.options.some((opt) => !opt || opt.trim() === '')) {
        return res.status(400).json({ message: `All options in question ${i + 1} must be filled` });
      }
    }

    const quiz = await Quiz.create({
      title,
      description: description || '',
      category: category || 'General',
      difficulty: difficulty || 'Medium',
      timeLimit: timeLimit || 10,
      createdBy: req.user._id,
      questions,
    });

    await quiz.populate('createdBy', 'name email');
    res.status(201).json({ message: 'Quiz created successfully', quiz });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: messages[0] });
    }
    res.status(500).json({ message: 'Server error creating quiz' });
  }
};

// GET /api/quizzes
const getQuizzes = async (req, res) => {
  try {
    const { search, category, difficulty, page = 1, limit = 9 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    if (category && category !== 'All') query.category = category;
    if (difficulty && difficulty !== 'All') query.difficulty = difficulty;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Quiz.countDocuments(query);
    const quizzes = await Quiz.find(query)
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('-questions.correctAnswer');

    res.json({
      quizzes,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        limit: parseInt(limit),
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching quizzes' });
  }
};

// GET /api/quizzes/:id
const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('createdBy', 'name');
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    // Strip correct answers from response
    const quizObj = quiz.toObject();
    quizObj.questions = quizObj.questions.map((q) => {
      const { correctAnswer, ...rest } = q;
      return rest;
    });

    res.json({ quiz: quizObj });
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching quiz' });
  }
};

// PUT /api/quizzes/:id
const updateQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    if (quiz.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this quiz' });
    }

    const { title, description, category, difficulty, timeLimit, questions } = req.body;

    if (questions) {
      for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        if (!q.question || !q.options || q.options.length !== 4 || q.correctAnswer === undefined) {
          return res.status(400).json({ message: `Question ${i + 1} is incomplete` });
        }
      }
    }

    Object.assign(quiz, { title, description, category, difficulty, timeLimit, questions });
    await quiz.save();
    await quiz.populate('createdBy', 'name email');

    res.json({ message: 'Quiz updated successfully', quiz });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: messages[0] });
    }
    res.status(500).json({ message: 'Server error updating quiz' });
  }
};

// DELETE /api/quizzes/:id
const deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    if (quiz.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this quiz' });
    }

    await Quiz.findByIdAndDelete(req.params.id);
    await Result.deleteMany({ quizId: req.params.id });

    res.json({ message: 'Quiz deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error deleting quiz' });
  }
};

// POST /api/quizzes/submit
const submitQuiz = async (req, res) => {
  try {
    const { quizId, answers, timeTaken } = req.body;

    if (!quizId || !answers) {
      return res.status(400).json({ message: 'Quiz ID and answers are required' });
    }

    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    let score = 0;
    const processedAnswers = quiz.questions.map((q, index) => {
      const selectedAnswer = answers[index] !== undefined ? answers[index] : null;
      const isCorrect = selectedAnswer === q.correctAnswer;
      if (isCorrect) score++;
      return {
        questionIndex: index,
        selectedAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect,
      };
    });

    const result = await Result.create({
      userId: req.user._id,
      quizId,
      score,
      totalQuestions: quiz.questions.length,
      answers: processedAnswers,
      timeTaken: timeTaken || 0,
    });

    res.status(201).json({
      message: 'Quiz submitted successfully',
      result: {
        _id: result._id,
        score,
        totalQuestions: quiz.questions.length,
        percentage: Math.round((score / quiz.questions.length) * 100),
        answers: processedAnswers,
        questions: quiz.questions,
        timeTaken: result.timeTaken,
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error submitting quiz' });
  }
};

module.exports = { createQuiz, getQuizzes, getQuizById, updateQuiz, deleteQuiz, submitQuiz };
