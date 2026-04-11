const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const analyticsController = require('../controllers/analyticsController');

/**
 * @swagger
 * /api/analytics/top-artists:
 *   get:
 *     summary: Get top artists
 *     description: Retrieve the most popular artists (requires authentication)
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Top artists retrieved successfully
 *       401:
 *         description: Unauthorized - invalid or missing token
 *       500:
 *         description: Server error
 */
router.get('/top-artists', authenticate, analyticsController.getTopArtists);

/**
 * @swagger
 * /api/analytics/most-active-users:
 *   get:
 *     summary: Get most active users
 *     description: Retrieve the most active users (requires authentication and admin role)
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Most active users retrieved successfully
 *       401:
 *         description: Unauthorized - invalid or missing token
 *       403:
 *         description: Forbidden - insufficient role
 *       500:
 *         description: Server error
 */
router.get('/most-active-users', authenticate, authorize('admin'), analyticsController.getMostActiveUsers);

module.exports = router;
