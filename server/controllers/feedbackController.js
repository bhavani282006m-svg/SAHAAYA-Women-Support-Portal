const Feedback = require("../models/Feedback");

const getAverageRating = async (req, res, next) => {
  try {
    const [summary] = await Feedback.aggregate([
      {
        $group: {
          _id: null,
          totalFeedback: { $sum: 1 },
          averageRating: { $avg: "$rating" }
        }
      }
    ]);

    res.json({
      totalFeedback: summary?.totalFeedback || 0,
      averageRating: summary ? Math.round(summary.averageRating * 100) / 100 : 0
    });
  } catch (error) {
    next(error);
  }
};

const createFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.create({
      user: req.admin.id,
      rating: req.body.rating,
      message: req.body.message
    });
    res.status(201).json(feedback);
  } catch (error) {
    next(error);
  }
};

const getMyFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.find({ user: req.admin.id }).sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    next(error);
  }
};

const getAllFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    next(error);
  }
};

const updateFeedbackReview = async (req, res, next) => {
  try {
    const updates = {};
    if (req.body.status !== undefined) updates.status = req.body.status;
    if (req.body.adminReply !== undefined) updates.adminReply = req.body.adminReply;

    const feedback = await Feedback.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    }).populate("user", "name email");
    if (!feedback) return res.status(404).json({ message: "Feedback not found" });
    res.json(feedback);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAverageRating,
  createFeedback,
  getMyFeedback,
  getAllFeedback,
  updateFeedbackReview
};
