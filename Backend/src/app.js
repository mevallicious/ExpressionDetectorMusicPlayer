const express = require("express")
const app = express()
const cookieParser = require("cookie-parser")
const cors =require("cors")
const authRoutes =require("./routes/auth.routes")
const songRoutes = require("./routes/song.routes")
const path= require("path")

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    credentials:true,
    origin:"http://localhost:5173"
}))
app.use(express.static("./public"))


app.use("/api/auth",authRoutes)
app.use("/api/songs",songRoutes)
app.use("*name",(req,res)=>{
    res.sendFile(path.join(__dirname,"..","/public/index.html"))
})

module.exports = app