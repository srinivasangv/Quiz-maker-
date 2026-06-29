const Quiz = require('../models/Quiz');
const Result = require('../models/Result');

// GET /api/user/dashboard
const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const createdQuizzes = await Quiz.find({ createdBy: userId })
      .sort({ createdAt: -1 })
      .populate('createdBy', 'name');

    const attemptedResults = await Result.find({ userId })
      .sort({ createdAt: -1 })
      .populate({
        path: 'quizId',
        select: 'title category difficulty questions',
        populate: { path: 'createdBy', select: 'name' },
      });

    const validResults = attemptedResults.filter((r) => r.quizId);

    const totalScore = validResults.reduce((sum, r) => sum + r.score, 0);
    const totalQuestions = validResults.reduce((sum, r) => sum + r.totalQuestions, 0);
    const averageScore = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

    res.json({
      stats: {
        totalQuizzesCreated: createdQuizzes.length,
        totalQuizzesAttempted: validResults.length,
        averageScore,
      },
      createdQuizzes,
      attemptedQuizzes: validResults.map((r) => ({
        _id: r._id,
        quiz: r.quizId,
        score: r.score,
        totalQuestions: r.totalQuestions,
        percentage: Math.round((r.score / r.totalQuestions) * 100),
        submittedAt: r.createdAt,
      })),
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching dashboard' });
  }
};

module.exports = { getDashboard };
