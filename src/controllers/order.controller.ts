import { Request, Response } from "express";
import {
  ORDER_STATUSES,
  OrderService,
  WORKER_ORDER_STATUSES,
} from "../services/order.service";

const orderService = new OrderService();

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

export const createOrder = async (req: Request, res: Response) => {
  const { assignee_id } = req.body ?? {};
  if (!isNonEmptyString(assignee_id)) {
    return res.status(400).json({
      message: "assignee_id are required",
    });
  }

  const {
    priority,
    total_amount,
    currency,
    notes,
    assign_at,
    client_name,
    client_address,
    client_phone,
  } = req.body;
  if (priority !== undefined && !isNonEmptyString(priority)) {
    return res
      .status(400)
      .json({ message: "priority must be a non-empty string" });
  }
  if (
    total_amount !== undefined &&
    (typeof total_amount !== "number" ||
      !Number.isFinite(total_amount) ||
      total_amount < 0)
  ) {
    return res
      .status(400)
      .json({ message: "total_amount must be a non-negative number" });
  }
  if (currency !== undefined && !isNonEmptyString(currency)) {
    return res
      .status(400)
      .json({ message: "currency must be a non-empty string" });
  }
  if (notes !== undefined && typeof notes !== "string") {
    return res.status(400).json({ message: "notes must be a string" });
  }
  if (
    assign_at !== undefined &&
    assign_at !== null &&
    (typeof assign_at !== "string" || Number.isNaN(Date.parse(assign_at)))
  ) {
    return res
      .status(400)
      .json({ message: "assign_at must be a valid date or null" });
  }

  try {
    const order = await orderService.createOrder(res.locals.user.id, {
      assignee_id,
      ...(priority !== undefined && { priority }),
      ...(total_amount !== undefined && { total_amount }),
      ...(currency !== undefined && { currency }),
      ...(notes !== undefined && { notes }),
      ...(assign_at !== undefined && { assign_at }),
      ...(client_name !== undefined && { client_name }),
      ...(client_address !== undefined && { client_address }),
      ...(client_phone !== undefined && { client_phone }),
    });
    return res.status(201).json(order);
  } catch (error) {
    return res.status(400).json({
      message:
        error instanceof Error ? error.message : "Unable to create order",
    });
  }
};

export const getOrders = async (_req: Request, res: Response) => {
  try {
    const orders = await orderService.getOrdersByAssignor(res.locals.user.id);
    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({
      message:
        error instanceof Error ? error.message : "Unable to retrieve orders",
    });
  }
};

export const getAssignedOrders = async (_req: Request, res: Response) => {
  try {
    const orders = await orderService.getOrdersByAssignee(res.locals.user.id);
    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({
      message:
        error instanceof Error
          ? error.message
          : "Unable to retrieve assigned orders",
    });
  }
};

export const updateAssignedOrderStatus = async (
  req: Request,
  res: Response,
) => {
  const { orderId } = req.params;
  const body = req.body ?? {};
  if (!isNonEmptyString(orderId)) {
    return res.status(400).json({ message: "orderId is required" });
  }
  // Workers may change the status only; reject any other field.
  const extraKeys = Object.keys(body).filter((key) => key !== "status");
  if (extraKeys.length > 0) {
    return res.status(400).json({
      message: `Only status can be updated. Unexpected field(s): ${extraKeys.join(", ")}`,
    });
  }
  const { status } = body;
  if (
    typeof status !== "string" ||
    !WORKER_ORDER_STATUSES.includes(
      status as (typeof WORKER_ORDER_STATUSES)[number],
    )
  ) {
    return res.status(400).json({
      message: `status must be one of: ${WORKER_ORDER_STATUSES.join(", ")}`,
    });
  }

  try {
    const order = await orderService.updateAssignedOrderStatus(
      orderId,
      res.locals.user.id,
      status as (typeof ORDER_STATUSES)[number],
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    return res.status(200).json(order);
  } catch (error) {
    return res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Unable to update order status",
    });
  }
};

export const getOrderStatus = async (req: Request, res: Response) => {
  const { orderId } = req.params;
  if (!isNonEmptyString(orderId)) {
    return res.status(400).json({ message: "orderId is required" });
  }

  try {
    const order = await orderService.getOrderStatus(
      orderId,
      res.locals.user.id,
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    return res.status(200).json(order);
  } catch (error) {
    return res.status(500).json({
      message:
        error instanceof Error
          ? error.message
          : "Unable to retrieve order status",
    });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  const { orderId } = req.params;
  const { status } = req.body ?? {};
  if (!isNonEmptyString(orderId)) {
    return res.status(400).json({ message: "orderId is required" });
  }
  if (
    typeof status !== "string" ||
    !ORDER_STATUSES.includes(status as (typeof ORDER_STATUSES)[number])
  ) {
    return res
      .status(400)
      .json({ message: `status must be one of: ${ORDER_STATUSES.join(", ")}` });
  }

  try {
    const order = await orderService.updateOrderStatus(
      orderId,
      res.locals.user.id,
      status as (typeof ORDER_STATUSES)[number],
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    return res.status(200).json(order);
  } catch (error) {
    return res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Unable to update order status",
    });
  }
};
