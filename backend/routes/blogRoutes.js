const express = require("express");
const Blog = require("../models/Blog");
const router = express.Router();

// TEST ROUTE
router.get("/test", (req, res) => {
  res.send("Blog route working");
});

// CREATE BLOG
router.post("/", async (req, res) => {
  try {
    console.log("Incoming blog request body:", req.body);

    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "All fields required" });
    }

    const blog = new Blog({
      title,
      content
    });

    await blog.save();

    console.log("Blog saved to DB");

    res.json({ message: "Blog added successfully" });
  } catch (error) {
    console.error("Blog create error:", error);
    res.status(500).json({ message: "Blog creation failed" });
  }
});

// GET BLOGS
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    console.error("Fetch blogs error:", error);
    res.status(500).json({ message: "Failed to fetch blogs" });
  }
});

module.exports = router;

