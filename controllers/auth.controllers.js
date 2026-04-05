const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/user.model');
const generateToken = require('../utils/generate.token');
require('dotenv').config();


const registerController = async (req, res) => {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();
    res.status(201).send({
        message: "User registered successfully",
        data: newUser
    });
}


const loginController = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    const token = generateToken(user);

    if (!user) {
        return res.status(404).send({
            message: "User not found"
        });
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).send({
            message: "Invalid credentials"
        });
    }
    res.send({
        message: "Login successful",
        token,
        data: {
            _id: user._id,
            email: user.email
        }
    });
}

const profileController = async (req, res) => {
    
    if (!req.headers.authorization.startsWith('Bearer ')) {
        return res.status(401).send({
            message: "Invalid token format"
        });
    }

    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).send({
            message: "Token not found"
        });
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    
    console.log(decodedToken);

    if (!decodedToken) {
        return res.status(401).send({
            message: "Invalid token"
        });
    }

    res.send({
        message: "Profile retrieved successfully",
        data: decodedToken
    });
}

module.exports = {
    registerController,
    loginController,
    profileController
}