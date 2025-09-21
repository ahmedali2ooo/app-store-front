"use server";

import api from "../api";

export const addProduct = async (params) => {
  const {
    productImages,
    productName,
    category,
    subCategory,
    description,
    price,
    discount,
    color,
    quantity,
  } = params;

  try {
    const response = await api.post("/product", {
      productImages,
      productName,
      category,
      subCategory,
      description,
      price,
      discount,
      color,
      quantity,
    });

    if (!response) {
      return { success: false, error: "something wrong in adding product" };
    }

    return { success: true };
  } catch (err) {
    throw new Error(`Failed to create product : ${err.message}`);
  }
};

export const fetchProducts = async (page, sort = "") => {
  try {
    const response = await api.get(`/product?page=${page}&sort=${sort}`);

    if (!response) {
      return { success: false, error: "something wrong in fetching Products" };
    }

    return {
      success: true,
      data: response.data.data,
      meta: response.data.meta,
    };
  } catch (error) {
    throw new Error(`Failed to fetch products : ${err.message}`);
  }
};

export const fetchOneProduct = async (id) => {
  try {
    const response = await api.get(`/product/${id}`);

    if (!response) {
      return {
        success: false,
        error: "something wrong in fetching the product",
      };
    }

    return response.data.data;
  } catch (error) {
    throw new Error(`Failed to fetch product : ${err.message}`);
  }
};

export const updateProduct = async (params, id) => {
  const {
    productImages,
    productName,
    category,
    subCategory,
    description,
    price,
    discount,
    color,
    quantity,
  } = params;

  try {
    const updatedProduct = await api.put(`/product/${id}`, {
      productImages,
      productName,
      category,
      subCategory,
      description,
      price,
      discount,
      color,
      quantity,
    });

    if (!updatedProduct)
      return {
        success: false,
        error: "something wrong in updating the product",
      };

    return { success: true };
  } catch (err) {
    throw new Error(`Failed to update product : ${err.message}`);
  }
};

export const deleteProduct = async (id) => {
  try {
    const deleteProduct = await api.delete(`/product/${id}`);

    if (!deleteProduct)
      return {
        success: false,
        error: "something wrong in deleting the product",
      };

    return { success: true };
  } catch (err) {
    throw new Error(`Failed to update product : ${err.message}`);
  }
};

export const fetchFilterProduct = async (filter, categoryName) => {
  try {
    const response = await api.get(`/product/?${filter}=${categoryName}`);

    if (!response) {
      return {
        success: false,
        error: "something wrong in fetching the product",
      };
    }

    return response.data.data;
  } catch (error) {
    throw new Error(`Failed to fetch product : ${err.message}`);
  }
};

export const addRating = async (data) => {
  try {
    const response = await api.post("/product/rating", data);

    if (!response) {
      return {
        success: false,
        error: "something wrong in adding rating for this product",
      };
    }

    return { success: true };
  } catch (err) {
    throw new Error(`Failed to rate this product : ${err.message}`);
  }
};

export const fetchRating = async (productId) => {
  try {
    const response = await api.get(`/product/rating/${productId}`);

    if (!response) {
      return {
        success: false,
        error: "something wrong in fetching the rate for this product",
      };
    }

    return response.data.data;
  } catch (error) {
    throw new Error(`Failed to fetch rate : ${err.message}`);
  }
};
