import { body } from "express-validator";

export const createProductValidator = [
  body("name").isString().notEmpty().withMessage("Name is required"),
  body("description").isString().notEmpty().withMessage("Description is required"),
  body("price").isNumeric()
    .isFloat({ min: 0.01 }).withMessage("Price must be a number greater than 0"),
  body("stockQuantity")
    .isInt({ min: 1 }).withMessage("Stock quantity must be an integer greater than 0"),
];

export const updateProductValidator = [
  body("id").isString().notEmpty().withMessage("Product Id is Required"),
  body("name").isString().notEmpty().withMessage("Name is required"),
  body("description").isString().notEmpty().withMessage("Description is required"),
  body("price")
    .isFloat({ min: 0.01 }).withMessage("Price must be a number greater than 0"),
  body("stockQuantity")
    .isInt({ min: 1 }).withMessage("Stock quantity must be an integer greater than 0"),
]

export const getAndDeleteProductValidator = [
  body("id").isString().notEmpty().withMessage("Product Id is Required"),
]