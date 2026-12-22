const express = require("express");
const { body, param } = require("express-validator");
const validate = require("../middleware/validate");
const { protect, requireAdmin, requireUser } = require("../middleware/auth");
const {
  getAverageRating,
  createFeedback,
  getMyFeedback,
  getAllFeedback,
  updateFeedbackReview
} = require("../controllers/feedbackController");

const router = express.Router();

router.get("/average", getAverageRating);
router.post(
  "/",
  protect,
  requireUser,
  [
    body().custom((value) => {
      const allowedFields = ["rating", "message"];
      const fields = Object.keys(value || {});
      if (fields.length !== allowedFields.length || fields.some((field) => !allowedFields.includes(field))) {
        throw new Error("Provide only a rating and feedback message");
      }
      return true;
    }),
    body("rating")
      .isInt({ min: 1, max: 5 })
      .withMessage("Rating must be between 1 and 5")
      .toInt(),
    body("message")
      .isString()
      .withMessage("Feedback must be between 10 and 2000 characters")
      .bail()
      .trim()
      .isLength({ min: 10, max: 2000 })
      .withMessage("Feedback must be between 10 and 2000 characters")
  ],
  validate,
  createFeedback
);
router.get("/mine", protect, requireUser, getMyFeedback);
router.get("/admin", protect, requireAdmin, getAllFeedback);
router.patch(
  "/admin/:id",
  protect,
  requireAdmin,
  [
    param("id").isMongoId().withMessage("A valid feedback ID is required"),
    body().custom((value) => {
      const allowedFields = ["status", "adminReply"];
      const fields = Object.keys(value || {});
      if (!fields.length || fields.some((field) => !allowedFields.includes(field))) {
        throw new Error("Provide a feedback status or admin reply only");
      }
      return true;
    }),
    body("status").optional().isIn(["new", "reviewed"]).withMessage("Feedback status is invalid"),
    body("adminReply")
      .optional()
      .isString()
      .withMessage("Admin reply must be text")
      .bail()
      .trim()
      .isLength({ max: 2000 })
      .withMessage("Admin reply cannot exceed 2000 characters")
  ],
  validate,
  updateFeedbackReview
);

module.exports = router;
