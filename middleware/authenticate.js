const jwt = require('jsonwebtoken');
const User = require('../models/user');
const sanitizeUser = require('../utils/sanitizeUser');

const authenticate = async (req, res, next) => {
    try {
        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                success: false,
                message: "JWT configuration is missing"
            });
        }

        // 1. Extract the JWT token from the Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: "You are not logged in. Please log in to get access."
            });
        }

        // Extract the token (remove 'Bearer ' prefix)
        const token = authHeader.split(' ')[1];

        // 2. Verify the JWT
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            if (error.name === 'JsonWebTokenError') {
                return res.status(401).json({
                    success: false,
                    message: "Invalid token"
                });
            }
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({
                    success: false,
                    message: "Your token has expired"
                });
            }
            // For any other JWT errors
            return res.status(401).json({
                success: false,
                message: "Invalid token"
            });
        }

        // 3. Check if the user still exists
        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User belonging to this token no longer exists"
            });
        }

        // 4. Attach user to request and call next()
        req.user = user;
        req.auth = sanitizeUser(user);
        next();

    } catch (error) {
        console.error('Authentication error:', error);
        res.status(500).json({
            success: false,
            message: "Server error during authentication"
        });
    }
};

module.exports = authenticate;

