
const express = require('express')

const { signup, Login } = require("../Controllers/UserController")
const { CretaeTodo, getTodo, deleteTodo, updatetodo } = require('../Controllers/TodoController')
const auth = require('../middleware/auth')
const router = express.Router()


// User Routes
router.post('/signup',signup)
router.post('/login',Login)

// todo routes
router.post('/addtodo' , auth ,CretaeTodo)
router.get('/gettodo', auth,getTodo)
router.delete('/delete/:id', auth,deleteTodo)
router.put('/update/:id', auth ,updatetodo)




module.exports = router