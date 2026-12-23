const sendMailModel = require("../models/sendMailModel.js")
const sendTriggerEmail = require('../services/send_email.js')

async function sendMail(req, res)
{
    const sender = req.user
    const{receiver_mail, content} = req.body
    await sendMailModel.create({
        receiver_mail,
        content
    })
    try{
        await sendTriggerEmail(sender.name, sender.email, receiver_mail, content)
        return res.status(200).json({
            message : "Email triggered successfully...",
            to : receiver_mail
        })
    }
    catch(err)
    {
        console.log(err)
        return res.status(500).json({
            message : "Email can't be sent"
        })
    }
}

module.exports = sendMail