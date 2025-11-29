const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    gmail: { type: String, required: true, unique: true, lowercase: true },
    isactive: { type: Boolean, required: true, default: true },
}, { timestamps: true }); // adds createdAt & updatedAt automatically

module.exports = mongoose.model('User', userSchema);