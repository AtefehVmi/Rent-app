import { User } from "./userSchema";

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
