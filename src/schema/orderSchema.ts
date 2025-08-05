import { Driver } from "./driverSchema";

interface Customer {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  phone_verified: boolean;
  email_verified: boolean;
  signup_complete: boolean;
}
export interface Order {
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
  id: number;
  customer: Customer;
  driver: Driver;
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
}
