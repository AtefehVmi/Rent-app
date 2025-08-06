import { PaginatedResponse } from "@/schema/base";
import { User, UserDetails } from "@/schema/userSchema";
import { instance } from "./instance";
import { Order } from "@/schema/orderSchema";

export async function getUserList(params?: {
  page: number;
  page_size: number | null;
}): Promise<PaginatedResponse<User>> {
  return await instance.get(`/support/users/`, {
    params,
  });
}

export async function getUserDetails(id: number): Promise<UserDetails> {
  return await instance.get(`/support/users/${id}/`);
}

export async function getUserOrders(
  id: number,
  params?: {
    page: number;
    page_size: number | null;
  }
): Promise<PaginatedResponse<Order>> {
  return await instance.get(`/support/users/${id}/orders/`, {
    params,
  });
}
