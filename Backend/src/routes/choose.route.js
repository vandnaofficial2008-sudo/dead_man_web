const express = require('express')
const {verify_login} = require('../middlewares/verify_login.js')
const {choiceUser, completeTask} = require("../controllers/choose.controller.js")

const router = express.Router()

router.post("/createTask", verify_login, choiceUser)
router.patch("/completeTask", verify_login, completeTask)

module.exports = router