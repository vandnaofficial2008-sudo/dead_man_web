require('dotenv').config()
const { Client } = require("@upstash/qstash")
const choiseModel = require('../models/choiseModel.js')
const sendMailModel = require('../models/sendMailModel.js')

const qstashClient = new Client({
    token: process.env.QSTASH_TOKEN
});

function buildTriggerDateIST(send_on_date, send_at_time) {
    const datePart = new Date(send_on_date).toISOString().split("T")[0];
    return new Date(`${datePart}T${send_at_time}:00+05:30`);
}

async function choiceUser(req, res){
    try{
        const userId = req.user._id
        const { task, send_on_date, send_at_time, penalty_type, receiver_mail, content } = req.body;

        const triggerDate = buildTriggerDateIST(send_on_date, send_at_time)

        if(isNaN(triggerDate.getTime()) || triggerDate <= new Date())
        {
            return res.status(400).json({
                message : "❌ Past in date or Time..."
            })
        }

        if (penalty_type === "Send Email") {
            await sendMailModel.findOneAndUpdate(
                { senderId: userId },
                { senderId: userId, receiver_mail, content },
                { upsert: true, new: true }
            );
        }

        const task_data = await choiseModel.create({
            userId, 
            task, 
            send_on_date, 
            send_at_time, 
            penalty_type
        })

        console.log("📤 Publishing to QStash URL:", `${process.env.BASE_URL}/api/triggers/fire`);
        const qstashRes = await qstashClient.publishJSON({
            url: `${process.env.BASE_URL}/api/triggers/fire`,
            body: { taskId: task_data._id },
            notBefore: Math.floor(triggerDate.getTime() / 1000)
        });
        console.log("✅ QStash Message ID:", qstashRes.messageId);

        return res.status(201).json({
            message : "Task created successfully...",
            task_id : task_data._id,
            triggerOn : triggerDate
        })
    }
    catch(err)
    {
        console.log(err)
        return res.status(500).json({
            message : "Error! Please try agin......"
        })
    }
}

async function completeTask(req, res) {
    try {
        const task = await choiseModel.findOneAndUpdate(
            { _id: req.params.id, status: "pending" },
            { $set: { status: "completed" } },
            { new: true }
        );

        if (!task) {
            return res.status(400).json({ message: "Task already completed or time already ran out!" });
        }

        return res.status(200).json({ message: "Task completed on time!", task });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {choiceUser, completeTask}