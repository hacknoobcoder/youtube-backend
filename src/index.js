import express from "express";
import dotenv, { config } from "dotenv";
import connectDB from "./db/index.js";
import { DB_NAME } from "./constants.js";
import mongoose from "mongoose";
import app from "./app.js"
dotenv.config({path:"./.env"})
// const app = express()


connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`server listening,${process.env.PORT}`)
    })
})
.catch((err)=>{
    console.log("MONGODB connection failed:",err)
})



app.get("/",(req,res)=>{
    res.send("server Running")
})





































// ;(async () =>{
//     try {
//         await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
//         app.on("error",(error)=>{
//             console.log("errr:" , error)
//             throw error
//         })
//             app.listen(process.env.PORT,()=>{
//     console.log(`app was listining${process.env.PORT}`)
//         })
//     } catch (error) {
//         console.log("eroor",error)
//         throw error
//     }
// })()


