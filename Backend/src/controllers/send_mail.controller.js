const sendMailModel = require("../models/sendMailModel.js")
const sendTriggerEmail = require('../services/send_email.js')

async function sendMail(req, res)
{
    const senderId = req.user._id.toString()
    const{receiver_mail, content} = req.body
    await sendMailModel.create({
        senderId,
        receiver_mail,
        content
    })
    try{
        return res.status(200).json({
            message : "Email penalty details saved for timer...",
            to : receiver_mail
        })
    }
    catch(err)
    {
        console.log(err)
        return res.status(500).json({
            message : "Penalty can't be saved..."
        })
    }
}

module.exports = sendMail