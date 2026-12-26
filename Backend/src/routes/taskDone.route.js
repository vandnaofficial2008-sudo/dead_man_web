const express = require('express')
const { verify_login } = require('../middlewares/verify_login')
const {updateDone} = require('../controllers/taskDone.controller.js')

const router = express.Router()

router.patch('/update/:_id', verify_login, updateDone)

module.exports = router