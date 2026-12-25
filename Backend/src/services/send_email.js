require('dotenv').config()
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SERVER_EMAIL,
    pass: process.env.SERVER_EMAIL_PASSWORD,
  },
});

async function sendTriggerEmail(sender_name, sender_email, send_Email, content) {

  await transporter.sendMail({
    from: `"Habit_Weird" <${process.env.SERVER_EMAIL}>`,
    to: send_Email,
    subject: "⏰ Time's Up! Task Penalty Triggered",
    html: `<h3>⏰ Time's up!</h3>
          <p>Sended by <strong>${sender_name},<br>sender's email ${sender_email}<br></strong>${content}</p>`,
  });
}

module.exports = sendTriggerEmail;