import express from "express"
import { createOrder } from "../controllers/orderController.js"
import { access } from "../middlewares/authMiddleware.js"


const router = express.Router()




router.post("/add-order" , access, createOrder)









export default router