require('dotenv').config()
const teleModel = require('../models/teleBot.model.js')

async function connectTelegram(req, res) {
  const userId = req.user._id.toString();
  const botUsername = process.env.TELE_BOT_USERNAME;
  const param = req.query.type === "group" ? "startgroup" : "start";

  res.redirect("https://telegram.me/" + botUsername + `?${param}=${userId}`);
  res.redirect("https://telegram.me/" + botUsername + "?start=" + userId);
}

async function syncTelegram(req, res) {
  try {
    const userId = req.user._id.toString();
    const url = "https://telegram.org" + process.env.TELE_API + "/getUpdates";

    const response = await fetch(url);
    const data = await response.json();

    if (!data.ok) {
      return res.status(400).json(data);
    }

    const match = data.result
      .reverse()
      .find((item) => item.message?.text?.includes(userId));

    if (!match) {
      return res.status(404).json({
        message: "No /start message found yet. Open the connect link and tap START in Telegram first.",
      });
    }

    const chat = match.message.chat;
    const chatId = String(chat.id);
    const chatTitle = chat.title || chat.first_name || "Telegram Chat";
    const chatType = chat.type || "private";

    const savedTelegram = await teleModel.findOneAndUpdate(
      { userId, chatId },
      { userId, chatId, chatTitle, chatType },
      { upsert: true, new: true }
    );

    res.status(201).json({
      message: "Telegram connected!",
      telegram: savedTelegram,
    });
  } 
  catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { connectTelegram, syncTelegram };