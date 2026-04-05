import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import userRoute from './routes/userRoutes.js'

dotenv.config()
const app = express()
const PORT= process.env.PORT

//middleware
app.use(express.json())
app.use('/api/users/', userRoute)


connectDB()

app.listen(PORT, () => {
    console.log('Server running on port: '+PORT)
})