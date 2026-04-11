const mongoose = require('mongoose');

const albumSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    releaseDate: {
        type: Date,
        default: Date.now
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'artist',
        required: true
    },
    songs: [{ type: mongoose.Schema.Types.ObjectID, ref: 'song'}]
}, {timestamps: true});

module.exports = mongoose.model('album', albumSchema);