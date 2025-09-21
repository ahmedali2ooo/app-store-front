"use server";

import api from "../api";

export const addCategory = async (params) => {
  const { name } = params;

  try {
    const response = await api.post("/category", {
      name,
    });

    if (!response) {
      return { success: false, error: "something wrong in adding category" };
    }

    return { success: true };
  } catch (err) {
    return { success: false, message: "Already exist" };
  }
};

export const fetchCategory = async (page) => {
  try {
    const category = await api.get(`/category?page=${page}`);

    if (!category) {
      return { success: false, error: "something wrong in fetching category" };
    }

    return category.data;
  } catch (error) {
    throw new Error(`Failed to fetch category : ${err.message}`);
  }
};

export const fetchOneCategory = async (id) => {
  try {
    const category = await api.get(`/category/${id}`);

    if (!category) {
      return { success: false, error: "something wrong in fetching category" };
    }

    return category.data;
  } catch (error) {
    throw new Error(`Failed to fetch category : ${err.message}`);
  }
};

export const updateCategory = async (params, id) => {
  const { name } = params;

  try {
    const updatedCategory = await api.put(`/category/${id}`, {
      name,
    });

    if (!updatedCategory)
      return {
        success: false,
        error: "something wrong in updating the category",
      };

    return { success: true };
  } catch (err) {
    throw new Error(`Failed to update category : ${err.message}`);
  }
};

export const deleteCategory = async (categoryId) => {
  try {
    const category = await api.delete(`/category/${categoryId}`);

    if (!category) {
      return { success: false, error: "something wrong in deleting category" };
    }

    return { success: true, category: category.data };
  } catch (error) {
    throw new Error(`Failed to delete category : ${err.message}`);
  }
};
