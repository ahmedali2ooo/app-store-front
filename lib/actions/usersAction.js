"use server";

import api from "../api";

export const fetchUsers = async (page) => {
  try {
    const response = await api.get(`/admin?page=${page}`);

    if (!response) {
      return { success: false, error: "something wrong in fetching users" };
    }

    return response.data;
  } catch (err) {
    throw new Error(`Failed to fetch users: ${err.message}`);
  }
};
