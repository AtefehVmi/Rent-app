import { Company } from "./companySchema";
import { User } from "./userSchema";

interface Documents {
  driver: number;
  license: string;
  identification: string;
}

export interface Location {
  id: number;
  time: string;
  driver: number;
  location: { lat: number; lng: number };
}
export interface Driver {
  company: Company;
  id: number;
  is_online: boolean;
  current_vehicle: number;
  profile: string;
  is_verified: boolean;
  signup_complete: boolean;
  is_active: boolean;
  created: string;
  user: User;
  documents: Documents;
}
