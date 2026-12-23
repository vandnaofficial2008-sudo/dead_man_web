const express = require('express')
const { verify_login } = require('../middlewares/verify_login')
const sendMail = require('../controllers/send_mail.controller')

const router = express.Router()

router.post('/sendMail', verify_login, sendMail)

module.exports = router