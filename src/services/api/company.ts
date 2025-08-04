import { Company, Employee } from "@/schema/companys";
import { instance } from "./instance";

export async function getCompanyInfo(params: {
  page: number;
  page_size: number | null;
}): Promise<Company> {
  return await instance.get("/support/company/", {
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
