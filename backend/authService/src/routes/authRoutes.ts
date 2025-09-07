import { Router } from "express";
import controller from "../controllers/authController";
import { loginValidator, registerValidator } from "../validators/authValidator";

const router = Router();

router.post('/register', registerValidator, controller.registerUser);
router.post('/login', loginValidator, controller.loginUser);

export default router;