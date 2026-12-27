const userModel = require('../models/userModel.js')

async function getUser(req, res)
{
    return res.status(200).json({
        message : "User found...",
        data : {
            id : req.user._id,
            name : req.user.name,
            email : req.user.email
        }
    })
}

module.exports = getUser