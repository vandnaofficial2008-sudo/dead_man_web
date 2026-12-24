require('dotenv').config()
const express = require('express')
const cookieParser = require("cookie-parser")

const login_route = require('./routes/login.route.js')
const logout_route = require('./routes/logOut.route.js')
const send_mail = require('./routes/sendMail.route.js')
const discord_route = require('./routes/discord.route.js')
const tele_route = require('./routes/tele.route.js')

const app = express()

app.use(cookieParser())
app.use(express.json())

app.use('/api/auth', login_route)
app.use('/api/auth', logout_route)
app.use('/api/auth', send_mail)
app.use('/api/discord', discord_route)
app.use('/api/telegram', tele_route)

module.exports = app