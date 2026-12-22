const express = require("express");
const { body } = require("express-validator");
const validate = require("../middleware/validate");
const { protect, requireAdmin } = require("../middleware/auth");
const { getResources, getResource, createResource, updateResource, deleteResource } = require("../controllers/resourceController");

const router = express.Router();
const validation = [
  body("title").trim().notEmpty().isLength({ max: 160 }),
  body("category").isIn(["Rights", "Scheme", "Helpline", "Organization"]),
  body("description").trim().isLength({ min: 20, max: 5000 }),
  body("contactNumber").optional({ checkFalsy: true }).trim(),
  body("websiteLink").optional({ checkFalsy: true }).isURL(),
  body("sourceUrl").trim().isURL().withMessage("A valid official source URL is required"),
  body("lastVerifiedAt").isISO8601().withMessage("A valid verification date is required")
];

router.get("/", getResources);
router.get("/:id", getResource);
router.post("/", protect, requireAdmin, validation, validate, createResource);
router.put("/:id", protect, requireAdmin, validation, validate, updateResource);
router.delete("/:id", protect, requireAdmin, deleteResource);

module.exports = router;
