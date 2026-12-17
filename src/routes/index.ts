import { Router } from "express";
import authRoutes from "../routes/auth.routes";
import orderRoutes from "../routes/order.routes";
import userRoutes from "../routes/user.routes";

const router = Router();
router.use("/auth", authRoutes);
router.use("/orders", orderRoutes);
router.use("/users", userRoutes);
export default router;
