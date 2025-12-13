import express from "express"
import { createCategory, deleteCategory, getAllCategories, updateCategory } from "../controllers/categoryController.js"

const router = express.Router()



router.get("/all-categories" , getAllCategories)
router.post("/add-category" , createCategory)
router.put("/update-category/:categoryId" , updateCategory)
router.delete("/delete-category/:categoryId" , deleteCategory)












export default router