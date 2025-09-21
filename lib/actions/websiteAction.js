"use server";

import api from "../api";

export const maintenance = async (isMaintenance) => {
  try {
    let response;
    if (isMaintenance) {
      response = await api.post("/admin/maintenance", { status: false });
    } else {
      response = await api.post("/admin/maintenance", { status: true });
    }

    if (!response) {
      return { success: false, error: "something wrong in handle maintenance" };
    }

    return { success: true, data: response.data };
  } catch (err) {
    throw new Error(`Failed in handle maintenance: ${err.message}`);
  }
};
