const express = require("express");
const User = require("../models/User");
const { body, param } = require("express-validator");
const validate = require("../middleware/validate");
const { protect, requireAdmin, requireUser } = require("../middleware/auth");
const { getMyProfile, updateMyProfile } = require("../controllers/userController");
const { getMyBookmarks, addMyBookmark, removeMyBookmark } = require("../controllers/bookmarkController");

const router = express.Router();

router.get("/me", protect, requireUser, getMyProfile);
router.patch(
  "/me",
  protect,
  requireUser,
  [
    body().custom((value) => {
      const allowedFields = ["name", "email"];
      const fields = Object.keys(value || {});
      if (!fields.length || fields.some((field) => !allowedFields.includes(field))) {
        throw new Error("Provide a name or email only");
      }
      return true;
    }),
    body("name").optional().trim().isLength({ min: 2, max: 100 }).withMessage("Name must be between 2 and 100 characters"),
    body("email").optional().trim().isEmail().withMessage("Enter a valid email")
  ],
  validate,
  updateMyProfile
);
router.get("/me/bookmarks", protect, requireUser, getMyBookmarks);
router.post(
  "/me/bookmarks",
  protect,
  requireUser,
  body("resourceId").isMongoId().withMessage("A valid resource ID is required"),
  validate,
  addMyBookmark
);
router.delete(
  "/me/bookmarks/:resourceId",
  protect,
  requireUser,
  param("resourceId").isMongoId().withMessage("A valid resource ID is required"),
  validate,
  removeMyBookmark
);

router.get("/count", protect, requireAdmin, async (req, res, next) => {
  try {
    res.json({ count: await User.countDocuments() });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
