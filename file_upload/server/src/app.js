const express = require("express")
const cors = require("cors")
const app = express()

const userRoutes = require("./routes/user.routes")
app.use(cors({ origin: "http://localhost:5173" }))
app.use(express.json())



app.use("/user",userRoutes)

module.exports = app