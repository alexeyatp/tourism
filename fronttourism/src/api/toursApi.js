import api from "./axiosConfig";

export const getTours = (params) => api.get("tours/", { params });
export const getTourById = (id) => api.get(`tours/${id}/`);
