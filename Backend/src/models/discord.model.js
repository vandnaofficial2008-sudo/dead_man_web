const mongoose = require('mongoose')

const discordSchema = mongoose.Schema({
    userId : {
        type: mongoose.Types.ObjectId,
        ref: 'user_data',
        required: true
    },
    webhookUrl : {
        type: String,
        required : true
    },
    channelName : String,
    guildId : String
},
{
    timestamps: true
})

const discordModel = mongoose.model("discordData", discordSchema)

module.exports = discordModel