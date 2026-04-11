const jwt = require('jsonwebtoken');
const User = require('../models/user');
const sanitizeUser = require('../utils/sanitizeUser');

// Generate JWT token
const generateToken = (user) => {
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not configured');
    }

    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );
};

// Register a new user
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide name, email, and password"
            });
        }

        // Check if user already exists
        const normalizedEmail = email.toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User with this email already exists"
            });
        }

        // Create new user (password will be hashed by pre-save middleware)
        const newUser = await User.create({
            name,
            email: normalizedEmail,
            password
        });

        // Generate JWT token
        const token = generateToken(newUser);

        // Return response without password
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            token,
            user: sanitizeUser(newUser)
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({
            success: false,
            message: "Server error during registration"
        });
    }
};

// Login user
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password"
            });
        }

        // Find user by email and include password field
        const normalizedEmail = email.toLowerCase();
        const user = await User.findOne({ email: normalizedEmail }).select('+password');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Compare passwords
        const isPasswordValid = await user.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = generateToken(user);

        // Return response without password
        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: sanitizeUser(user)
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: "Server error during login"
        });
    }
};

const getCurrentUser = async (req, res) => {
    return res.status(200).json({
        success: true,
        user: sanitizeUser(req.user)
    });
};

module.exports = {
    register,
    login,
    getCurrentUser,
    generateToken
};

