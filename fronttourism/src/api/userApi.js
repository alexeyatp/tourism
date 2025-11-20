import api from "./axiosConfig";

export const getUsers = () => api.get("users/");

export const register = (userData) => api.post("users/", userData);

export const login = (credentials) => api.post("http://localhost:8000/api-token-auth/", credentials);

export const getMe = () => api.get("users/me/");
