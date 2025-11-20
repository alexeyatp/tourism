import api from "./axiosConfig";

export const getFavorites = () => api.get("favorites/");

export const addFavorite = (tourId) => api.post("favorites/", { tour: tourId });

export const removeFavorite = (id) => api.delete(`favorites/${id}/`);
