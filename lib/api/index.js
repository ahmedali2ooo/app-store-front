import axios from "axios";
import { auth } from "@/auth";

const api = axios.create({
  baseURL: "https://app-store-back.vercel.app/api/v1",
});

// https://app-store-back.vercel.app/api/v1
// http://localhost:8000/api/v1
// Axios Interceptor to set the appropriate Content-Type
api.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    config.headers["Content-Type"] = "multipart/form-data";
  } else {
    config.headers["Content-Type"] = "application/json";
  }
  return config;
});

api.interceptors.request.use(
  async (config) => {
    const session = await auth();

    if (session && session.user.token) {
      config.headers.token = session.user.token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      console.error("Error FROM API INSTANCE:", error);
    } else if (error.request) {
      console.error("Error: No response from server  FROM API INSTANCE");
    } else {
      console.error("Error FROM API INSTANCE:", error.message);
    }
    return Promise.reject(error);
  }
);

export default api;
