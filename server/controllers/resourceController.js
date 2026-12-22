const Resource = require("../models/Resource");

const getResources = async (req, res, next) => {
  try {
    res.json(await Resource.find().sort({ dateAdded: -1 }));
  } catch (error) {
    next(error);
  }
};

const getResource = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json(resource);
  } catch (error) {
    next(error);
  }
};

const createResource = async (req, res, next) => {
  try {
    res.status(201).json(await Resource.create(req.body));
  } catch (error) {
    next(error);
  }
};

const updateResource = async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json(resource);
  } catch (error) {
    next(error);
  }
};

const deleteResource = async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json({ message: "Resource deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getResources, getResource, createResource, updateResource, deleteResource };
