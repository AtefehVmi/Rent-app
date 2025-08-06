import { PaginatedResponse } from "@/schema/base";
import { instance } from "./instance";
import { Driver, Location } from "@/schema/driverSchema";

export async function getDrivers(params?: {
  page: number;
  page_size: number | null;
}): Promise<PaginatedResponse<Driver>> {
  return await instance.get(`/support/drivers/`, {
    params,
  });
}

export async function getDriverDetails(id: number): Promise<Driver> {
  return await instance.get(`/support/drivers/${id}/`);
}

export async function getDriverOrders(
  id: number,
  params?: {
    page: number;
    page_size: number | null;
  }
): Promise<PaginatedResponse<Driver>> {
  return await instance.get(`/support/drivers/${id}/orders/`, {
    params,
  });
}

export async function getDriverLocation(id: number): Promise<Location> {
  return await instance.get(`/support/drivers/${id}/location/`);
}
