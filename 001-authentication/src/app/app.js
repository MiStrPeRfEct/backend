import express from "express";
import jwt from "jsonwebtoken";

const app = express();

app.use(express.json());

app.get("/api", (req, res) =>{
    res.status(200).json({
        message: "welcome to the authentication API"
    })
})

app.post("/api/auth/register", (req, res) =>{
    const {email, name, password} = req.body;

    const token = jwt.sign({
        email,
        name
    },
    "1129d657dd6d63e0e205e4cddd98a6310d648270d262bec53b0507eb85b5054a270e35b5d49592477c678857b92722f27e131b399580cf2d")

    res.status(201).json({
        message: "user created successfully",
        data: {
            email, name
        },
        token
    })

})




export default app;