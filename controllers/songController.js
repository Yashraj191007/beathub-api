const Song = require('../models/Song');
const { encodeCursor, decodeCursor } = require('../utils/cursor');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');

const getSongsCursor = async (req, res) => {
  try {
    if (req.query.page || req.query.limit) {
      const { page, limit, skip } = getPagination(req.query);
      const [songs, total] = await Promise.all([
        Song.find()
          .sort({ createdAt: -1, _id: -1 })
          .skip(skip)
          .limit(limit)
          .lean(),
        Song.countDocuments()
      ]);

      return res.status(200).json({
        success: true,
        data: songs,
        pagination: buildPaginationMeta({ total, page, limit })
      });
    }

    const limit = Math.min(parseInt(req.query.limit) || 10, 100);
    const encodedCursor = req.query.cursor;
    const cursor = encodedCursor ? decodeCursor(encodedCursor) : null;
    const query = cursor ? { _id: { $lt: cursor } } : {};

    const songs = await Song.find(query)
      .sort({ _id: -1 })
      .limit(limit + 1)
      .lean();

    const hasMore = songs.length > limit;

    if (hasMore) {
      songs.pop();
    }

    const nextCursor =
      hasMore && songs.length > 0
        ? encodeCursor(songs[songs.length - 1]._id)
        : null;

    return res.status(200).json({
      success: true,
      data: songs,
      pagination: {
        nextCursor,
        hasMore,
        limit,
        count: songs.length,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = { getSongsCursor };
