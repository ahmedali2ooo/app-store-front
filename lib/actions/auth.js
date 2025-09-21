"use server";

import api from "../api";
import { signIn } from "@/auth";

export const signInWithCredentials = async (params) => {
  const { email, password } = params;

  try {
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result.error) {
      return { success: false, error: result.error };
    }

    return { success: true };
  } catch (error) {
    switch (error.type) {
      case "CredentialsSignin":
      case "CallbackRouteError":
        return { error: "Invalid credentials!" };
      default:
        return { error: "Something went wrong!" };
    }
  }
};

export const signUp = async (params) => {
  const { fullName, email, password } = params;

  try {
    const response = await api.post("/user/signup", {
      name: fullName,
      email,
      password,
    });

    if (!response) {
      return { success: false, error: "something wrong in registration" };
    }

    await signInWithCredentials({ email, password });

    return { success: true };
  } catch (error) {
    throw new Error(`Failed to create user : ${error.message}`);
  }
};

export const updateUserData = async (data) => {
  console.log(data, 55555555);

  try {
    const response = await api.put(`/user`, data);
  } catch (error) {
    throw new Error(`Failed to update data : ${error.message}`);
  }
};

export const deleteUser = async (userId) => {
  try {
    const response = await api.delete(`/user/${userId}`);

    if (!response) {
      return { success: false, error: "something wrong in deleting user" };
    }

    return { success: true, res: response.data };
  } catch (error) {
    throw new Error(`Failed to delete user : ${error.message}`);
  }
};

export const updatingUserStatus = async (userId) => {
  try {
    const response = await api.put(`/admin/${userId}`);

    if (!response) {
      return { success: false, error: "something wrong in updating user" };
    }

    return { success: true, res: response.data };
  } catch (error) {
    throw new Error(`Failed to update user : ${error.message}`);
  }
};

export const updatingUserRole = async (userId) => {
  try {
    const response = await api.put(`/admin/role/${userId}`);

    if (!response) {
      return { success: false, error: "something wrong in updating user role" };
    }

    return { success: true, res: response.data };
  } catch (error) {
    throw new Error(`Failed to update user role : ${error.message}`);
  }
};
