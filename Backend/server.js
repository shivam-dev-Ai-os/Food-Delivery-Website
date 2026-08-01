import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import { connectDB } from "./config/connectDB.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoutes.js"



// app config 
const app = express()
const port = 4000
// Load .env file here at the very top
dotenv.config();



// middleware
app.use(express.json())
app.use(cors())


// DB connect
connectDB();

// api endpoint
app.use("/api/food",foodRouter)
app.use("/image",express.static("uploads"))
app.use("/api/user",userRouter)

app.listen(port,()=>{
    console.log(`server started on http://localhost:${port}`)
})



