import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { checkUserGrpc } from "../grpc/services/userGrpcService";

const createOrder = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {

    const { userId, status, totalAmount, items } = req.body;

    console.log(req.body);

    const userExist = await checkUserGrpc(userId);
    if (!userExist) {
      res.status(400).json("User does not exist")
    }

    res.status(200).json("Log")

  } catch (error) {
    return res.status(500).json("Internal Server Error");
  }
}

export default { createOrder };