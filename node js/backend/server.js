require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Use project routes
const projectRoutes = require('./routes/projects');
app.use('/api/projects', projectRoutes);

// Start server
app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));
