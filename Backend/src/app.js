require('dotenv').config()
const express = require('express')
const cookieParser = require("cookie-parser")
const cors = require('cors')
const connectDb = require('./db/db.js')

const login_route = require('./routes/login.route.js')
const logout_route = require('./routes/logOut.route.js')
const send_mail = require('./routes/sendMail.route.js')
const create_task = require('./routes/choose.route.js')
const discord_route = require('./routes/discord.route.js')
const tele_route = require('./routes/tele.route.js')
const trigger_route = require('./routes/trigger.route.js')
const fetchTasks = require('./routes/getTasks.route.js')
const taskUpdate = require('./routes/taskDone.route.js')
const getUser = require('./routes/getUser.route.js')
const connectDb = require('./db/db.js')

const app = express()

app.use(cors({
    origin: [
        "https://habit-weird-front.vercel.app",
        "http://localhost:5173"
    ],
    credentials : true
}))
app.use(cookieParser())

app.use(async (req, res, next) => {
    try {
        await connectDb();
        next();
    } catch (error) {
        console.error("Database connection failed:", error);
        res.status(500).json({ message: "Database connection failed" });
    }
});

app.use('/api/triggers', trigger_route)

app.use(express.json())

app.use('/api/auth', login_route)
app.use('/api/auth', logout_route)
app.use('/api/auth', send_mail)
app.use('/api/task', create_task)
app.use('/api/discord', discord_route)
app.use('/api/telegram', tele_route)
app.use('/api/tasks', fetchTasks)
app.use('/api/tasks', taskUpdate)
app.use('/api/get', getUser)

module.exports = app