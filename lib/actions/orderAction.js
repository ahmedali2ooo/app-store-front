"use server";

import { auth } from "@/auth";
import api from "../api";

export const createOrder = async (info) => {
  const session = await auth();

  const userId = session.user.id;

  try {
    const response = await api.post(`/user/${userId}/order`, info);

    if (!response) {
      return { success: false, error: "something wrong in creating order" };
    }

    return { success: true, data: response.data };
  } catch (error) {
    throw new Error(`Failed to creating order : ${err.message}`);
  }
};

export const payByStripe = async (orderId) => {
  try {
    const response = await api.post("/stripePayment/services", { orderId });

    if (!response) {
      return {
        success: false,
        error: "something wrong in paying with stripe",
      };
    }

    return { success: true, data: response.data };
  } catch (error) {
    throw new Error(`Failed to pay by stripe : ${err.message}`);
  }
};

export const fetchOrders = async () => {
  const session = await auth();

  const userId = session.user.id;
  try {
    const response = await api.get(`/admin/getOrder/${userId}`);

    if (!response) {
      return { success: false, error: "something wrong in fetching orders" };
    }

    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch orders : ${err.message}`);
  }
};
