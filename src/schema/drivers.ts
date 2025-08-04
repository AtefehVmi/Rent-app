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
