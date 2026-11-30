const express = require('express')
const {UserController} = require('../../controllers')
const router = express.Router()
const { UserMiddleware } = require('../../middleware')

router.post('/signup', UserMiddleware.validateSignup, UserController.createUser)
router.post('/login', UserMiddleware.validateLogin, UserController.loginUser)
router.get('/:id', UserMiddleware.authenticateUser, UserController.getUser)

module.exports = router