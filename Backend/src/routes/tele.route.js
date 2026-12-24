const express = require('express')

const {verify_login} = require('../middlewares/verify_login.js')
const {connectTelegram, syncTelegram} = require('../controllers/teleBot.controller.js')

const router = express.Router()

router.get('/connect', verify_login, connectTelegram)
router.get('/sync', verify_login, syncTelegram)

module.exports = router