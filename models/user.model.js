const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: {
        unique: [true, 'Email already exists'],
        required: true,
        type: String
    },
    password: {
        required: [true, 'Password is required'],
        type: String
    }
})

module.exports = mongoose.model('User', userSchema);