export interface Vehicles {
  id: number;
  company: number;
  van_type: number;
  brand: string;
  model: string;
  plate_number: string;
  year: string;
  specifications: {};
  is_active: boolean;
}

export interface Employee {
  results: { id: number; user: number; company: number; position: string }[];
  total: number;
  per_page: number;
}

export interface Company {
  results: {
    vehicles: Vehicles[];
    employees: Employee[];
    id: number;
    name: string;
    company_type: number;
    registeration_number: string;
    vat_number: string;
    tel_number: string;
    city: string;
    zip_code: string;
    street: string;
    is_Active: boolean;
    created: string;
    updated: string;
  }[];
  total: number;
  per_page: number;
}
