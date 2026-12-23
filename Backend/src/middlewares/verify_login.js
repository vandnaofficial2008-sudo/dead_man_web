const jwt = require('jsonwebtoken')
const userModel = require('../models/userModel')

async function verify_login(req, res, next)
{
    const token = req.cookies.token
    if(!token)
    {
        return res.status(404).json({
            message : "User not logged-in..."
        })
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_KEY)
        if(!decoded)
        {
            return res.status(400).json({
                message : "Invalid token..."
            })
        }
        const user = await userModel.findOne({email : decoded.email})
        req.user = user
        next()
    }
    catch(err)
    {
        console.log(err)
        return res.status(400).json({
            message : "Some error in token..."
        })
    }
}

module.exports = {verify_login}