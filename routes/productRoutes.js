import express from "express";
import { getAllProducts, addProduct, deleteProduct } from "../controller/productController.js";

const router = express.Router();

router.get("/all", getAllProducts);
router.post("/add", addProduct);
router.delete("/delete/:id", deleteProduct);

export default router;
