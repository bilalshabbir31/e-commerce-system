import {Router} from "express";
import controller from "../controllers/productController";
import { validateToken, authorizeRole, AuthRequest } from '../../../shared/middlewares/auth';
import { createProductValidator, getAndDeleteProductValidator, updateProductValidator } from "../validators/productValidator";

const productRouter = Router();

productRouter.use(validateToken);

productRouter.get("/getAll", controller.getAllProducts);
productRouter.post("/create", createProductValidator, controller.createProduct);
productRouter.patch("/update", updateProductValidator, controller.updateProduct);
productRouter.get("/getById", getAndDeleteProductValidator, controller.getProductById);
productRouter.delete("/delete", getAndDeleteProductValidator, controller.deleteProduct);

export default productRouter;