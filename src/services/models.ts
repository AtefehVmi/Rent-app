export interface Order {
  count: number;
  next: string;
  previous: string;
  results: {
    origin: { lat: number; lng: number };
    destination: { lat: number; lng: number };
    id: number;
    customer: number;
    driver: number;
    vehicle: number;
    origin_name: string;
    destination_name: string;
    date: string;
    van_type: number;
    movers: number;
    extra_details: {};
    price: number;
    status: string;
    stage: string;
    is_paid: boolean;
    customer_rating: number;
    ended_at: string;
    started_at: string;
    created: string;
    updated: string;
  }[];
}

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
