import { clientStorage } from "@/utils/clientStorage";
import { createAppErrorMessage } from "@/utils/createAppErrorMessage";
import { isServer } from "@/utils/isServer";
import axios from "axios";

export const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASEURL,
});

instance.interceptors.request.use(
  async function (config) {
    if (isServer()) {
      if (process.env.NODE_ENV === "development") {
        config.headers.Authorization = `Token ${process.env.NEXT_PUBLIC_TOKEN}`;
      }
      // see: https://github.com/vercel/next.js/issues/49757
      const cookies = await import("next/headers");
      const headers = await cookies.headers();
      config.headers.Cookie = headers.get("Cookie");
    } else {
      if (process.env.NODE_ENV === "development") {
        const token = clientStorage.getToken();
        if (token) {
          config.headers.Authorization = `Token ${process.env.NEXT_PUBLIC_TOKEN}`;
        }
      }
    }

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  function (response) {
    return response.data;
  },
  function (error) {
    error.appError = createAppErrorMessage(error);

    return Promise.reject(error);
  }
);
