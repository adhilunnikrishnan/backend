import express from "express"
import cors from "cors"
import helmet from "helmet"
import dotenv from "dotenv"
import authRouter from "./src/Routes/authRoutes.js"
import connectToDatabase from "./src/config/db.js"


dotenv.config()

const PORT = process.env.PORT || 5000

const app = express()

app.use(cors())
app.use(helmet())

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/api/auth", authRouter)

await connectToDatabase()

app.listen(PORT, ()=>{
    console.log(`server running on port:`, PORT)
})