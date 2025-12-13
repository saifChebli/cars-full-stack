import express from "express"
import connect_DB from "./config/db.js"
import categoryRoutes from "./routes/categoryRoutes.js"
import carRoutes from "./routes/carRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import authRoutes from "./routes/authRoutes.js"


const PORT = process.env.port


const app = express()

app.use(express.json())


// Define Routes

app.use("/api/category" , categoryRoutes)
app.use("/api/car" , carRoutes)
app.use("/api/order" , orderRoutes)
app.use("/api/auth" , authRoutes)
// Connect to database

connect_DB()




















app.listen(PORT , () => {
    console.log("server is running !!!!")
})