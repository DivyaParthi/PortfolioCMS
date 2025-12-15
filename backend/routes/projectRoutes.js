const express = require("express");
const router = express.Router();
const Project = require("../models/Project"); // create Project model next
const jwt = require("jsonwebtoken");

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ message: "No token provided" });

  jwt.verify(token, process.env.JWT_SECRET || "mysecretkey", (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token" });
    req.userId = decoded.id;
    next();
  });
};

// Add project
router.post("/", verifyToken, async (req, res) => {
  try {
    const { title, description, link } = req.body;
    const project = new Project({ title, description, link });
    await project.save();
    res.status(201).json({ message: "Project added successfully", project });
  } catch (error) {
    console.log("Project add error:", error.message);
    res.status(500).json({ message: "Failed to add project" });
  }
});

// Get all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch projects" });
  }
});

module.exports = router;
