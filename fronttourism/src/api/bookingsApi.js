import api from "./axiosConfig";

export const getCart = () => api.get("bookings/");

export const addToCart = (bookingData) => api.post("bookings/", bookingData);

export const removeFromCart = (id) => api.delete(`bookings/${id}/`);

export const checkout = (id) => api.patch(`bookings/${id}/`, { status: "paid" });
