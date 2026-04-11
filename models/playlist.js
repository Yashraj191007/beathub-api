const mongoose = require('mongoose')

const playlistSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true
    },
    songs:[{type:mongoose.Schema.Types.ObjectId,
        ref:'song',
    required:true
    }]
},{timestamps:true})

module.exports = mongoose.model('playlist',playlistSchema)