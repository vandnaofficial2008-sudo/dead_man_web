const express = require('express')
const getUser = require('../controllers/getUser.controller')
const {verify_login} = require('../middlewares/verify_login.js')

const router = express.Router()

router.get('/user', verify_login, getUser)

module.exports = router