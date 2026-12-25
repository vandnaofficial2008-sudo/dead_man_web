const mongoose = require("mongoose")

const mailSchema = new mongoose.Schema({
    senderId : {
        type : mongoose.Types.ObjectId,
        required: true
    },
    receiver_mail : {
        type : String,
        required : [true, "Receiver's email is required..."]
    },
    content : {
        type : String,
        required : [true, "Trigger message is required..."]
    }
})

const mailModel = mongoose.model("Mail Schema", mailSchema)

module.exports = mailModel