import express from "express"
import connect_DB from "./config/db.js"


const PORT = process.env.port


const app = express()




// Connect to database

connect_DB()




















app.listen(PORT , () => {
    console.log("server is running !!!!")
})