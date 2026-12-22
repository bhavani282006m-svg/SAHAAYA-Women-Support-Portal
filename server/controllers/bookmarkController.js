const Bookmark = require("../models/Bookmark");
const Resource = require("../models/Resource");

const getMyBookmarks = async (req, res, next) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.admin.id })
      .populate("resource")
      .sort({ createdAt: -1 });
    res.json(bookmarks.filter((bookmark) => bookmark.resource));
  } catch (error) {
    next(error);
  }
};

const addMyBookmark = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.body.resourceId);
    if (!resource) return res.status(404).json({ message: "Resource not found" });

    const bookmark = await Bookmark.create({
      user: req.admin.id,
      resource: resource._id
    });
    await bookmark.populate("resource");
    res.status(201).json(bookmark);
  } catch (error) {
    if (error.code === 11000) {
      try {
        const bookmark = await Bookmark.findOne({
          user: req.admin.id,
          resource: req.body.resourceId
        }).populate("resource");
        if (bookmark) return res.json(bookmark);
      } catch (lookupError) {
        return next(lookupError);
      }
    }
    next(error);
  }
};

const removeMyBookmark = async (req, res, next) => {
  try {
    const bookmark = await Bookmark.findOneAndDelete({
      user: req.admin.id,
      resource: req.params.resourceId
    });
    if (!bookmark) return res.status(404).json({ message: "Bookmark not found" });
    res.json({ message: "Bookmark removed" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMyBookmarks, addMyBookmark, removeMyBookmark };
