import { Request, Response } from "express";
import { validationResult } from "express-validator";
import productService from "../services/productService";

const getAllProducts = async (req: Request, res: Response) => {
  try {
    const response = await productService.getAll();
    res.status(response.status).json(response.data);
  } catch (error) {
    return res.status(500).json("Internal Server Error");
  }
}

const createProduct = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { name, description, price, stockQuantity } = req.body;
  try {
    const response = await productService.createProduct(name, description, price, stockQuantity);
    res.status(response.status).json(response.data);
  } catch (error) {
    return res.status(500).json("Internal Server Error");
  }
}

const updateProduct = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { id, name, description, price, stockQuantity } = req.body;
  try {
    const response = await productService.updateProduct(id, name, description, price, stockQuantity);
    res.status(response.status).json(response.data);
  } catch (error) {
    return res.status(500).json("Internal Server Error");
  }
}

const deleteProduct = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { productId } = req.body;
  try {
    const response = await productService.deleteById(productId);
    res.status(response.status).json(response.data);
  } catch (error) {
    return res.status(500).json("Internal Server Error");
  }
}

const getProductById = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { id } = req.body;
  try {
    const response = await productService.findById(id);
    res.status(response.status).json(response.data);
  } catch (error) {
    return res.status(500).json("Internal Server Error");
  }
}

export default { createProduct, updateProduct, getProductById, deleteProduct, getAllProducts };