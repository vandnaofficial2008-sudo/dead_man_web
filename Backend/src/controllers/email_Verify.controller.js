require('dotenv').config()
const jwt = require('jsonwebtoken')
const userModel = require('../models/userModel')

async function verify_email(req, res)
{
    const{token} = req.query
    if(!token)
    {
        return res.status(404).json({
            message : "Token is missing..."
        })
    }
    const decoded = jwt.verify(token, process.env.JWT_KEY)
    if(decoded.purpose!='Email verification')
    {
        return res.status(400).json({
            message : "Invalid or expired token..."
        })
    }
    const user = await userModel.findOneAndUpdate({
        email : decoded.email
    }, {isVerified : true})

    if(!user)
    {
        return res.status(404).json({
            message : "User not found..."
        })
    }
    return res.redirect(`${process.env.FRONTEND_URL || 'https://habit-weird-front.vercel.app'}/verified`);
    // res.status(200).json({
    //     message : "You can go back and login..."
    // })
}

module.exports = verify_email