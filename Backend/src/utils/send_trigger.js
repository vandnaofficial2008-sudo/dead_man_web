require('dotenv').config()

const discordModel = require("../models/discord.model");
const telegramModel = require("../models/teleBot.model");
const userModel = require("../models/userModel.js");
const sendMailModel = require('../models/sendMailModel.js')
const sendTriggerEmail = require('../services/send_email.js')

async function sendDiscordPenalty(userId, taskText) {
    const discordRecord = await discordModel.findOne({ userId }).sort({createdAt : -1});
    if (!discordRecord || !discordRecord.webhookUrl) {
        throw new Error("No Discord webhook connected for this user");
    }

    const response = await fetch(discordRecord.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            content: `⏰ **Time's up!** They failed to complete this task on time:\n> **${taskText}**`
        })
    });

    if (!response.ok) {
        throw new Error(`Discord webhook failed with status ${response.status}`);
    }
}

async function sendTelegramPenalty(userId, taskText) {
    const teleRecord = await telegramModel.findOne({ userId }).sort({ createdAt: -1 });
    if (!teleRecord || !teleRecord.chatId) {
        throw new Error("No Telegram chat connected for this user");
    }

    const botToken = process.env.TELE_API;
    const url = "https://api.telegram.org/bot" + botToken + "/sendMessage";
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: teleRecord.chatId,
            text: `⏱️ Time's up! They failed to complete this task on time:\n\n📌 ${taskText}`
        })
    });

    const data = await response.json();
    if (!response.ok || !data.ok) {
        throw new Error(`Telegram API failed: ${data.description || response.status}`);
    }
}

async function sendEmailPenalty(userId, taskText) {
    const sender = await userModel.findById(userId);
    const mailConfig = await sendMailModel.findOne({ senderId : userId }).sort({ createdAt: -1 });

    if (!sender || !mailConfig || !mailConfig.receiver_mail) {
        throw new Error("Email penalty details not found for this user");
    }

    const emailBody = mailConfig.content || `⏰ Time's up! They failed to complete this task on time: ${taskText}`;
    await sendTriggerEmail(sender.name, sender.email, mailConfig.receiver_mail, emailBody);
}

module.exports = { sendDiscordPenalty, sendTelegramPenalty, sendEmailPenalty };
