import Category from "../models/categorySchema.js";

export const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        res.status(200).json({ success: true, data: categories });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching categories" });
    }
};

export const addCategory = async (req, res) => {
    const { name, image } = req.body;
    try {
        const newCategory = new Category({ name, image });
        await newCategory.save();
        res.status(201).json({ success: true, message: "Category added successfully", data: newCategory });
    } catch (error) {
        console.error("Error adding category", error);
        res.status(500).json({ success: false, message: "Error adding category" });
    }
};

export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        await Category.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Category deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error deleting category" });
    }
};
