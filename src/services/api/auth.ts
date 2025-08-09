import { Admin } from "@/schema/authSchema";
import axios from "axios";
import { instance } from "./instance";
import { UserDetails } from "@/schema/userSchema";

export async function login(params: {
  email: string;
  password: string;
  captcha?: string | null;
}): Promise<Admin> {
  const { data } = await axios.post(
    `${process.env.NEXT_PUBLIC_API_BASEURL}/users/email/sign-in/`,
    {
      email: params?.email,
      password: params?.password,
      ...(params.captcha && { captcha: params.captcha }),
    }
  );
  return data;
}

export async function logout() {
  const token = localStorage.getItem("token");

  return await axios.post(
    `${process.env.NEXT_PUBLIC_API_BASEURL}/user/logout/`,
    null,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
}

export async function getUser(): Promise<UserDetails> {
  return await instance.get("/user/me/");
}

export async function UpdateUserProfile(data: {
  email?: string;
  first_name?: string;
  last_name?: string;
  phone_number: string;
}) {
  return await instance.patch<UserDetails>("/user/manage/", data);
}
