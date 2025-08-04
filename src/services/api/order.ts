import { Order } from "@/schema/orders";
import { instance } from "./instance";
import { PaginatedResponse } from "@/schema/base";

export async function getOrdersList(): Promise<PaginatedResponse<Order>> {
  return await instance.get("/support/orders/");
}
