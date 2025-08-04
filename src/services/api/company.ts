import { Company, Employee } from "@/schema/companys";
import { instance } from "./instance";
import { PaginatedResponse } from "@/schema/base";

export async function getCompaniesList(params?: {
  page: number;
  page_size: number | null;
}): Promise<PaginatedResponse<Company>> {
  return await instance.get("/support/companies/", {
    params,
  });
}

export async function getCompanyEmployees(
  params: {
    page: number;
    page_size: number | null;
  },
  id: number
): Promise<Employee> {
  return await instance.get(`/support/company/${id}/employees/`, {
    params,
  });
}
