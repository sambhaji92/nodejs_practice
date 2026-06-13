import express from 'express'
const app = express()
import mongoose from 'mongoose'
import { connectDB } from './config/database.js'
import AddmissionRoutes from "./routes/addmission_routes.js"



// Database Connection
 connectDB()
 
app.set('view engine','ejs')
app. use(express.urlencoded({extended:false}))
app.use(express.static('public'))

 app.use("/",AddmissionRoutes)

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})