const mongoose = require('mongoose');

// 1. Core User Schema (for Login & Roles)
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // In production, hash this using bcrypt!
    role: { type: String, enum: ['admin', 'student', 'faculty'], required: true },
    email: { type: String, required: true, unique: true }
});

// 2. Student Schema
const StudentSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rollNo: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    department: String,
    attendance: { type: Number, default: 100 },
    feesPaid: { type: Boolean, default: false }
});

// 3. Faculty Schema
const FacultySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    employeeId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    department: String,
    subjects: [String]
});

// Export Models
const User = mongoose.model('User', UserSchema);
const Student = mongoose.model('Student', StudentSchema);
const Faculty = mongoose.model('Faculty', FacultySchema);

module.exports = { User, Student, Faculty };