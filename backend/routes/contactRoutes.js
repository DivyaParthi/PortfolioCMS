const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

// Test route
router.get("/test", (req, res) => {
  res.send("Contact route working");
});

// Create contact message
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields required" });
    }

    const contact = new Contact({ name, email, message });
    await contact.save();

    // Optional: Send email (can comment out if testing)
    // ...

    res.json({ message: "Message sent successfully" });
  } catch (error) {
    console.error("Contact error:", error);
    res.status(500).json({ message: "Failed to send message" });
  }
});

module.exports = router;

