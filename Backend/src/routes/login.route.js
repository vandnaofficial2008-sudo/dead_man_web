const express = require('express')
const loginController = require('../controllers/login.controller.js')
// const verify_email = require('../controllers/email_Verify.controller.js')

const router = express.Router()

router.post('/login', loginController)
// router.get('/verify-email', verify_email)

module.exports = router