export interface Admin {
  token: string;
  email: string;
  phone_number: string;
  phone_verified: boolean;
  email_verified: boolean;
  signup_complete: boolean;
  is_staff: boolean;
  is_superuser: boolean;
}
