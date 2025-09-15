import { body } from "express-validator";

export const createOrderValidator = [
  body("userId").isNumeric().notEmpty().withMessage("UserId is required"),
  body("status").isString().notEmpty().withMessage("Status is required"),
  body("totalAmount").isNumeric()
    .isFloat({ min: 0.01 }).withMessage("totalAmount must be a number greater than 0"),
  body("orderItems").isArray().notEmpty().withMessage("Items is required")
];
