import { Order } from "@/schema/orderSchema";
import { instance } from "./instance";
import { PaginatedResponse } from "@/schema/base";

export async function getOrdersList(params?: {
  page: number;
  page_size: number | null;
}): Promise<PaginatedResponse<Order>> {
  return await instance.get("/support/orders/", {
    params,
  });
}

export async function getOrderDetails(id: number): Promise<Order> {
  return await instance.get(`/support/orders/${id}/`);
}
