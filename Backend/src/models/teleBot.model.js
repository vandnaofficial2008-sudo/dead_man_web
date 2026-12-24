const mongoose = require('mongoose')

const teleSchema = new mongoose.Schema({
    userId :{
        type: mongoose.Types.ObjectId,
        ref: 'user_data',
        required: true
    },
    chatId : {
        type : String,
        required : true
    },
    chatTitle : {
        type : String,
        default : "Private Chat"
    },
    chatType : {
        type : String,
        default : "private"
    }
},
{
    timestamps : true
})

const teleModel = mongoose.model("teleModel", teleSchema)

module.exports = teleModel