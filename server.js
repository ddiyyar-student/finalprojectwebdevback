const express = require('express')
require('dotenv').config()

const connectDB = require('./config/db')

const app = express()

connectDB()

app.use(express.json())
app.use(express.static('public'))

app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/users', require('./routes/userRoutes'))
app.use('/api/jobs', require('./routes/jobRoutes'))

app.listen(process.env.PORT)
