import express from "express";
import { getAllCategories, addCategory, deleteCategory } from "../controller/categoryController.js";

const router = express.Router();

router.get("/all", getAllCategories);
router.post("/add", addCategory);
router.delete("/delete/:id", deleteCategory);

export default router;
