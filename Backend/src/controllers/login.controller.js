const userModel = require('../models/userModel.js')
const sendVerificationEmail = require('../services/verify_email.js')
const jwt = require('jsonwebtoken')

async function login(req, res){
    const{name, email} = req.body
    const user = await userModel.findOne({email})
    if(!user)
    {
        const user = await userModel.create({
            name,
            email
        })
    }
    if(!user.isVerified){
        const verifyToken = jwt.sign({email: email, purpose: 'Email verification'}, process.env.JWT_KEY, {expiresIn : '15m'})
        await sendVerificationEmail(name, email, verifyToken)
        return res.status(400).json({
            message : "Verification email sent! Please check your inbox."
        })
    }
    const loginToken = jwt.sign({email: email}, process.env.JWT_KEY, {expiresIn: '7d'})
    res.cookie("token", loginToken,{
        httpOnly : true,
        secure : true,
        sameSite : 'none',
        maxAge : 7*24*60*60*1000
    })
    res.status(201).json({
        message : "User logged-in successfully...",
        data : {
            name : name,
            email : email
        }
    })
}

module.exports = login