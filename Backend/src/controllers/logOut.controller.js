const userModel = require("../models/userModel.js")

async function logOut(req, res)
{
    const {email} = req.params

    res.clearCookie("token")

    await userModel.findOneAndDelete({email})

    res.status(200).json({
        message : "User logged-out successfully..."
    })
}

module.exports = logOut