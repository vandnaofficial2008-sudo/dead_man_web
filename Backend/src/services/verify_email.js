require('dotenv').config()
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SERVER_EMAIL,
    pass: process.env.SERVER_EMAIL_PASSWORD,
  },
});

async function sendVerificationEmail(name, userEmail, token) {
  const verifyLink = `${process.env.SERVER_URL}/api/auth/verify-email?token=${token}`;

  await transporter.sendMail({
    from: `"Habit_Weird" <${process.env.SERVER_EMAIL}>`,
    to: userEmail,
    subject: "Email Verification",
    html: `<p>Hello ${name},<p>Thankyou for visiting our site...\n</p>Click <a href="${verifyLink}">here</a> to verify your email.</p>`,
  });
}

module.exports = sendVerificationEmail;