async function sendTelegramMessage(chatId, text) {
  const url = "https://telegram.org" + process.env.TELE_API + "/sendMessage";

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
    }),
  });

  const data = await response.json();
  if (!data.ok) {
    throw new Error(data.description || "Failed to send Telegram message");
  }
}

module.exports = sendTelegramMessage;
