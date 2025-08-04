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

export interface User {
  id: number;
  last_login: string;
  is_superuser: boolean;
  first_name: string;
  last_name: string;
  is_staff: boolean;
  is_active: boolean;
  date_joined: string;
  email: string;
  phone_number: string;
  phone_verified: boolean;
  email_verified: boolean;
  signup_complete: boolean;
  groups: number[];
  user_permissions: number[];
}
export interface Driver {
  company: string;
  id: number;
  is_online: boolean;
  current_vehicle: number;
  profile: string;
  is_verified: boolean;
  signup_complete: boolean;
  is_active: boolean;
  created: string;
  user: User;
}

export interface Company {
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
}
