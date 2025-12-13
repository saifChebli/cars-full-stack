import express from 'express'
import { createCar, deleteCar, getAllCars, getSingleCar, updateCar } from '../controllers/carController.js'


const router = express.Router()



router.get("/all-cars" , getAllCars)
router.post("/add-car" , createCar)
router.get("/get-car/:carId" , getSingleCar)
router.put("/update-car/:carId" , updateCar)
router.delete("/delete-car/:carId" , deleteCar)





export default router