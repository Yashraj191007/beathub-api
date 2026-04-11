require('dotenv').config();
const mongoose = require('mongoose');
const Artist = require('../models/artist');
const Album = require('../models/album');
const Song = require('../models/song');
const Playlist = require('../models/playlist');
const User = require('../models/user');

async function seed() {
  try {
    console.log('Connecting to database...');

    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is required');
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to database.');

    await Promise.all([
      Artist.deleteMany({}),
      Album.deleteMany({}),
      Song.deleteMany({}),
      Playlist.deleteMany({}),
      User.deleteMany({})
    ]);

    const artist = await Artist.create({
      name: 'Daft Punk',
      genre: 'Electronic'
    });

    const album = await Album.create({
      title: 'Discovery',
      releaseDate: new Date('2001-03-12'),
      artist: artist._id
    });

    const song = await Song.create({
      title: 'One More Time',
      duration: 320,
      genre: 'Electronic',
      album: album._id,
      artist: artist._id,
      playCount: 1000
    });

    const user = await User.create({
      name: 'Music Fan',
      email: 'fan@example.com',
      password: 'Password123!',
      role: 'admin'
    });

    const playlist = await Playlist.create({
      name: 'Gym Jams',
      owner: user._id,
      songs: [song._id],
      description: 'High energy tracks'
    });

    console.log(`Created Artist: ${artist.name}`);
    console.log(`Created Album: ${album.title}`);
    console.log(`Created Song: ${song.title}`);
    console.log(`Created User: ${user.name}`);
    console.log(`Created Playlist: ${playlist.name}`);
    console.log('Seeding complete!');

    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
