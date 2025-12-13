import Category from "../models/Category.js"





export const createCategory = async (req,res) => {
    try {
        const { name } = req.body
        const category = await Category.create({name})
        res.status(201).json({message : "Category created successfully" , category})
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}


export const getAllCategories = async (req,res) => {
    try {
        const categories = await Category.find()
        res.status(200).json(categories)
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}


export const updateCategory = async (req,res) => {
    const { categoryId } = req.params
    const { name } = req.body
    try {
        const category = await Category.findById(categoryId)

        if (!category) return res.status(404).json({message : "Category not found"})

        if (name) category.name = name

        await category.save()
        
        res.status(200).json({message : "Category updated" , category})
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}

export const deleteCategory = async (req,res) => {
    const { categoryId } = req.params
    try {
      await Category.findByIdAndDelete(categoryId)
        res.status(200).json({message  : "Category deleted successfully"})
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}