import supabase from "../config/supabase";

export const ORDER_STATUSES = [
  "pending",
  "assigned",
  "picked_up",
  "in_transit",
  "delivered",
  "cancelled",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

// Statuses a worker (assignee) may set on an order assigned to them.
export const WORKER_ORDER_STATUSES = [
  "picked_up",
  "in_transit",
  "delivered",
] as const;

export interface CreateOrderInput {
  assignee_id: string;
  priority?: string;
  total_amount?: number;
  currency?: string;
  notes?: string;
  assign_at?: string | null;
  client_name?: string;
  client_address?: string;
  client_phone?: string;
}

export class OrderService {
  async createOrder(assignorId: string, input: CreateOrderInput) {
    const { data, error } = await supabase
      .from("orders")
      .insert({ ...input, assignor_id: assignorId })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  async getOrdersByAssignor(assignorId: string) {
    const { data, error } = await supabase
      .from("orders")
      .select()
      .eq("assignor_id", assignorId)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data;
  }

  async getOrdersByAssignee(assigneeId: string) {
    const { data, error } = await supabase
      .from("orders")
      .select()
      .eq("assignee_id", assigneeId)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data;
  }

  // Only the status (and completed_at on delivery) is ever written here.
  async updateAssignedOrderStatus(
    orderId: string,
    assigneeId: string,
    status: OrderStatus,
  ) {
    const updates: { status: OrderStatus; completed_at?: string } = { status };
    if (status === "delivered") updates.completed_at = new Date().toISOString();

    const { data, error } = await supabase
      .from("orders")
      .update(updates)
      .eq("order_id", orderId)
      .eq("assignee_id", assigneeId)
      .select()
      .maybeSingle();

    if (error) throw new Error(error.message);
    return data;
  }

  async getOrderStatus(orderId: string, assignorId: string) {
    const { data, error } = await supabase
      .from("orders")
      .select("order_id, status")
      .eq("order_id", orderId)
      .eq("assignor_id", assignorId)
      .maybeSingle();

    if (error) throw new Error(error.message);
    return data;
  }

  async updateOrderStatus(
    orderId: string,
    assignorId: string,
    status: OrderStatus,
  ) {
    const updates: { status: OrderStatus; completed_at?: string } = { status };
    if (status === "delivered") updates.completed_at = new Date().toISOString();

    const { data, error } = await supabase
      .from("orders")
      .update(updates)
      .eq("order_id", orderId)
      .eq("assignor_id", assignorId)
      .select()
      .maybeSingle();

    if (error) throw new Error(error.message);
    return data;
  }
}
