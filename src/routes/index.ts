import { Router } from "express";
import authRoutes from "../routes/auth.routes";
import orderRoutes from "../routes/order.routes";

const router = Router();
router.use("/auth", authRoutes);
router.use("/orders", orderRoutes);
export default router;
