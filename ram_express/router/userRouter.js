
const express = require('express');
const { register, regForm} = require('../controller/userController');

const userRouter = express.Router()

userRouter.get("/",regForm)
userRouter.post("/register",register)

userRouter.get("/login", loginForm)
userRouter.post("/login", login)

module.exports = userRouter
