const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { User, Student, Faculty } = require('./models');

const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // Allows your HTML frontend to talk to this backend

// MongoDB Connection String (Replace with your Local or MongoDB Atlas URI)
const MONGO_URI = "mongodb://localhost:27017/maharaja_college"; 

mongoose.connect(MONGO_URI)
    .then(() => console.log("Connected securely to MongoDB..."))
    .catch(err => console.error("Database connection failed:", err));

// --- API ROUTES ---

// 1. Authentication Route (Login)
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        // Find user by username
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ success: false, message: "User not found" });
        }

        // Check password (plain text match for simplicity; use bcrypt in production)
        if (user.password !== password) {
            return res.status(400).json({ success: false, message: "Incorrect password" });
        }

        // Successfully authenticated
        res.json({
            success: true,
            message: "Login successful!",
            user: {
                id: user._id,
                username: user.username,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({ success: false, message: "Server error occurred" });
    }
});

// 2. Fetch Dashboard Data based on user Role
app.get('/api/dashboard/:role/:userId', async (req, res) => {
    const { role, userId } = req.params;

    try {
        if (role === 'student') {
            const data = await Student.findOne({ userId: userId });
            return res.json(data);
        } else if (role === 'faculty') {
            const data = await Faculty.findOne({ userId: userId });
            return res.json(data);
        } else {
            return res.json({ message: "Welcome Admin. Accessing all systems." });
        }
    } catch (error) {
        res.status(500).json({ message: "Error fetching profile data" });
    }
});

// Start the backend server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running smoothly on http://localhost:${PORT}`);
});