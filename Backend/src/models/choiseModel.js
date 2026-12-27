const mongoose = require('mongoose')

const formModel = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    task : {
        type : String,
        required : [true, "Task is required..."],
        lowercase : true
    },
    send_on_date : {
        type :Date,
        required : [true, "Date is required"]
    },
    send_at_time : {
        type: String,
        required: [true, "Sending time is required..."],
        match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Time must be in HH:mm format"]
    },
    penalty_type: {
        type: String,
        enum : ["Telegram Message", "Send Email", "Discord Message"],
        required : [true, "Penalty type is required..."]
    },
    status : {
        type : String,
        enum: ["pending", "sent", "failed", "completed"], 
        default: "pending"
    },
    proofText : {
        type : String,
        default : ""
    },
    proofLink : {
        type : String,
        default : "",
        match : [/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/i, "Enter a valid url..."]
    }

})

const formSchema = mongoose.model("formData", formModel)

module.exports = formSchema