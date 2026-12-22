const express = require("express");
const { body } = require("express-validator");
const validate = require("../middleware/validate");
const { login, registerUser, loginUser } = require("../controllers/authController");

const router = express.Router();
router.post("/login",
  [
    body("email").isEmail().withMessage("Enter a valid email"),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
  ],
  validate,
  login
);

router.post("/register",
  [
    body("name").trim().isLength({ min: 2, max: 100 }).withMessage("Name must be at least 2 characters"),
    body("email").isEmail().withMessage("Enter a valid email"),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
  ],
  validate,
  registerUser
);

router.post("/user/login",
  [
    body("email").isEmail().withMessage("Enter a valid email"),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
  ],
  validate,
  loginUser
);
module.exports = router;
