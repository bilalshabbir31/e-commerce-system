import { body } from "express-validator";

export const loginValidator = [
  body("email").isString().isEmail().notEmpty().withMessage('Email is Required'),
  body('password').isString().notEmpty().withMessage('Password is required'),
];

export const registerValidator = [
  body("name").isString().notEmpty().withMessage("Name is Required"),
  body("email").isString().notEmpty().isEmail().withMessage('Email is Required'),
  body('password').isString().notEmpty().withMessage('Password is required'),
]