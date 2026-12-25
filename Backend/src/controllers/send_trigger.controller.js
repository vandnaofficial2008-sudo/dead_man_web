require('dotenv').config()

const { Receiver } = require("@upstash/qstash");
const choiseModel = require("../models/choiseModel.js");
const { sendDiscordPenalty, sendTelegramPenalty, sendEmailPenalty } = require("../utils/send_trigger.js");

const receiver = new Receiver({
    currentSigningKey: process.env.QSTASH_CURRENT_SIGNING_KEY,
    nextSigningKey: process.env.QSTASH_NEXT_SIGNING_KEY
});

async function fireTrigger(req, res) {
    try {
        const signature = req.headers["upstash-signature"];
        const rawBody = req.body.toString();

        const isValid = await receiver.verify({
            signature,
            body: rawBody,
            url: `${process.env.BASE_URL}/api/triggers/fire`
        });

        if (!isValid) {
            return res.status(401).json({ message: "Invalid QStash signature" });
        }

        const { taskId } = JSON.parse(rawBody);

        const task = await choiseModel.findOneAndUpdate(
            { _id: taskId, status: "pending" },
            { $set: { status: "sent" } },
            { new: true }
        );

        if (!task) {
            return res.status(200).json({ message: "Task already completed or handled" });
        }

        try {
            if (task.penalty_type === "Discord Message") {
                await sendDiscordPenalty(task.userId, task.task);
            } else if (task.penalty_type === "Telegram Message") {
                await sendTelegramPenalty(task.userId, task.task);
            } else if (task.penalty_type === "Send Email") {
                await sendEmailPenalty(task.userId, task.task);
            }
        } catch (sendError) {
            await choiseModel.findByIdAndUpdate(task._id, { status: "failed" });
            return res.status(500).json({
                message: "Failed to send penalty",
                error: sendError.message
            });
        }

        return res.status(200).json({ message: "Penalty sent successfully" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = { fireTrigger };