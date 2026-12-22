const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    category: { type: String, required: true, enum: ["Rights", "Scheme", "Helpline", "Organization"] },
    description: { type: String, required: true, trim: true, minlength: 20, maxlength: 5000 },
    contactNumber: { type: String, trim: true, default: "" },
    websiteLink: { type: String, trim: true, default: "" },
    dateAdded: { type: Date, default: Date.now },
    sourceUrl: { type: String, trim: true, required: true },
    lastVerifiedAt: { type: Date, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resource", resourceSchema);
