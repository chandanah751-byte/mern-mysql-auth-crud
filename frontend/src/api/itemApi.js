import axiosInstance from "./axios";

export const getItems = () => {
  return axiosInstance.get("/items");
};

export const getItem = (id) => {
  return axiosInstance.get(`/items/${id}`);
};

export const createItem = (data) => {
  return axiosInstance.post("/items", data);
};

export const updateItem = (id, data) => {
  return axiosInstance.put(`/items/${id}`, data);
};

export const deleteItem = (id) => {
  return axiosInstance.delete(`/items/${id}`);
};