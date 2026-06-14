const express = require('express')
const cors = require('cors')
const app = express()
const Router = require('./routes/loginRoute')
const connectDB = require('./dbconfig/db')
app.use(cors({origin:'*'}))
app.use(express.json())

connectDB()
app.use('/api',Router)







app.listen(3000, ()=>{
    console.log('Server is running on port 3000')
})