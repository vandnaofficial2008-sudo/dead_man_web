const express = require('express')

const {discordConnect, discordCallback} = require('../controllers/discord.controller.js')
const { verify_login } = require('../middlewares/verify_login.js')

const router = express.Router()

router.get('/connect', verify_login, discordConnect)
router.get('/callback', discordCallback)

module.exports = router