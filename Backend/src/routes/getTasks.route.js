const express = require('express')
const { verify_login } = require('../middlewares/verify_login')
const getTasks = require('../controllers/getTasks.controller.js')

const router = express.Router()

router.get('/fetch', verify_login, getTasks)

module.exports = router