const express = require('express')

const {fireTrigger} = require('../controllers/send_trigger.controller.js')
const { verify_login } = require('../middlewares/verify_login.js')

const router = express.Router()

router.post("/fire", express.raw({ type: "application/json" }), fireTrigger)

module.exports = router