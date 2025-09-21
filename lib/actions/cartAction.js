"use server";

import api from "../api";

export const addCartAction = async (productId, count) => {
  try {
    const response = await api.post("/cart", {
      productId,
      count,
    });

    if (!response) {
      return { success: false, error: "something wrong in adding to cart" };
    }

    return { success: true };
  } catch (err) {
    throw new Error(`Failed to add to cart : ${err.message}`);
  }
};

export const fetchCartItems = async (userId) => {
  try {
    const response = await api.get(`/cart/${userId}`);

    if (!response) {
      return { success: false, error: "something wrong in fetching the cart" };
    }

    return { success: true, data: response.data.data };
  } catch (err) {
    throw new Error(`Failed to fetch cart items : ${err.message}`);
  }
};

export const deleteCart = async (cartId) => {
  try {
    const response = await api.delete(`/cart/${cartId}`);

    if (!response) {
      return { success: false, error: "something wrong in delete the cart" };
    }

    return { success: true, data: response.data };
  } catch (err) {
    throw new Error(`Failed to delete cart item : ${err.message}`);
  }
};
