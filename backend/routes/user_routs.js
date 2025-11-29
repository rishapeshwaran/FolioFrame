const express = require('express')
const router = express.Router();
const user_controller = require('../controller/user_controller')


router.post('/register', user_controller.registerUser)
router.post('/login',user_controller.loginUser)
router.post('/checkUser',user_controller.checkUser)


module.exports = router