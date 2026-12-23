const express = require('express')

const logOutController = require('../controllers/logOut.controller.js')
const router = express.Router()

router.delete('/logout/:email', logOutController)

module.exports = router