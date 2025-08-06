import { Company, Employee, Vehicles } from "@/schema/companySchema";
import { instance } from "./instance";
import { PaginatedResponse } from "@/schema/base";
import { Driver } from "@/schema/driverSchema";
import { Order } from "@/schema/orderSchema";

export async function getCompaniesList(params?: {
  page: number;
  page_size: number | null;
}): Promise<PaginatedResponse<Company>> {
  return await instance.get("/support/companies/", {
    params,
  });
}

export async function getCompanyDetails(id: number): Promise<Company> {
  return await instance.get(`/support/companies/${id}/`);
}

export async function getCompanyEmployees(
  id: number,
  params?: {
    page: number;
    page_size: number | null;
  }
): Promise<PaginatedResponse<Employee>> {
  return await instance.get(`/support/companies/${id}/employees/`, {
    params,
  });
}

export async function getCompanyVehicles(
  id: number,
  params?: {
    page: number;
    page_size: number | null;
  }
): Promise<PaginatedResponse<Vehicles>> {
  return await instance.get(`/support/companies/${id}/vehicles/`, {
    params,
  });
}

export async function getCompanyDrivers(
  id: number,
  params?: {
    page: number;
    page_size: number | null;
  }
): Promise<PaginatedResponse<Driver>> {
  return await instance.get(`/support/companies/${id}/drivers/`, {
    params,
  });
}

export async function getCompanyOrders(
  id: number,
  params?: {
    page: number;
    page_size: number | null;
  }
): Promise<PaginatedResponse<Order>> {
  return await instance.get(`/support/companies/${id}/orders/`, {
    params,
  });
}
