import { PaginatedResponse } from "@/schema/base";
import { User } from "@/schema/userSchema";
import { instance } from "./instance";

export async function getUsers(params?: {
  page: number;
  page_size: number | null;
}): Promise<PaginatedResponse<User>> {
  return await instance.get(`/support/users/`, {
    params,
  });
}
