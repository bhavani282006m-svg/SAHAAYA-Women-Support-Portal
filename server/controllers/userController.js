const User = require("../models/User");

const serializeProfile = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt
});

const getMyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.admin.id);
    if (!user) return res.status(404).json({ message: "User account not found" });
    res.json(serializeProfile(user));
  } catch (error) {
    next(error);
  }
};

const updateMyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.admin.id);
    if (!user) return res.status(404).json({ message: "User account not found" });

    if (req.body.name !== undefined) user.name = req.body.name;
    if (req.body.email !== undefined) user.email = req.body.email.toLowerCase();

    await user.save();
    res.json(serializeProfile(user));
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyProfile, updateMyProfile };
