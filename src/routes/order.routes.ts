import { Router } from "express";
import {
  createOrder,
  getAssignedOrders,
  getOrders,
  getOrderStatus,
  updateAssignedOrderStatus,
  updateOrderStatus,
} from "../controllers/order.controller";
import { requireAuth } from "../middlewares/require-auth";

const router = Router();

router.use(requireAuth);
router.post("/", createOrder);
router.get("/", getOrders);
router.get("/assigned", getAssignedOrders);
router.patch("/assigned/:orderId/status", updateAssignedOrderStatus);
router.get("/:orderId/status", getOrderStatus);
router.patch("/:orderId/status", updateOrderStatus);

export default router;
