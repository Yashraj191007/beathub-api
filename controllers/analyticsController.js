const Artist = require('../models/artist');
const User = require('../models/user');

const getTopArtists = async (req, res) => {
  try {
    const artists = await Artist.find()
      .sort({ followers: -1, createdAt: -1 })
      .limit(5)
      .select('name genre followers socialLinks createdAt')
      .lean();

    return res.status(200).json({
      success: true,
      message: 'Top artists retrieved successfully',
      data: artists
    });
  } catch (error) {
    console.error('Error fetching top artists:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching top artists'
    });
  }
};

const getMostActiveUsers = async (req, res) => {
  try {
    const users = await User.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    return res.status(200).json({
      success: true,
      message: 'Most active users retrieved successfully',
      data: users.map((user) => ({
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        joinedAt: user.createdAt
      }))
    });
  } catch (error) {
    console.error('Error fetching most active users:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching most active users'
    });
  }
};

module.exports = {
  getTopArtists,
  getMostActiveUsers
};
