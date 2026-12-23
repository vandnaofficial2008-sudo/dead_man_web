const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, "Name is required"],
        trim : true,
        lowercase : true
    },
    email : {
        type : String,
        unique : true,
        required : true,
        match : [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/ , "Enter a valid e-mail"],
        lowercase : true
    },
    isVerified : {
        type : Boolean,
        default : false
    }
})

const userModel = mongoose.model("user_data", userSchema)

module.exports = userModel