const mongoose = require("mongoose")

const songSchema = mongoose.Schema({
    songUrl:{
        type:String,
        required:true
    },
    posterUrl:{
        type:String,
        required:true
    },
    duration: { type: String },
    title:{
        type:String,
        required:true
    },
    mood:{
        type:String,
        enum:{
            values:["happy","sad","surprised"]
        }
    }
})

const songModel = mongoose.model("songs",songSchema)

module.exports = songModel