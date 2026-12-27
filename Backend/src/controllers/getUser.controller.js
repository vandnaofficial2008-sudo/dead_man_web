const userModel = require('../models/userModel.js')

async function getUser(req, res)
{
    if (!req.user) {
        return res.status(401).json({ message: "User not found or not logged in" });
    }
    return res.status(200).json({
        message : "User found...",
        data : {
            id : req.user?._id,
            name : req.user?.name,
            email : req.user?.email
        }
    })
}

module.exports = getUser