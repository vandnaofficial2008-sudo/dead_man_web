require('dotenv').config()
const express = require('express')
const cookieParser = require("cookie-parser")

const login_route = require('./routes/login.route.js')
const logout_route = require('./routes/logOut.route.js')

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth', login_route)
app.use('/api/auth', logout_route)

module.exports = app