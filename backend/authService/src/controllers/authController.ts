import { Request, Response } from "express";
import { validationResult } from "express-validator";
import authService from "../services/authService";

const registerUser = async (req: Request, res: Response) => {
  // validate request body
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { name, email, password } = req.body;
  try {
    const response = await authService.registerUser(name, email, password);
    res.status(response.status).json(response.data);
  } catch (error) {
    return res.status(500).json("Internal Server Error");
  }
}

const loginUser = async (req: Request, res: Response) => {
  // validate request body
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body;
  try {
    const response = await authService.loginUser(email, password);
    res.status(response.status).json(response.data);
  } catch (error) {
        return res.status(500).json("Internal Server Error");

  }
}

export default { registerUser, loginUser };