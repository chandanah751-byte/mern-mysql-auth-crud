import axiosInstance from "./axios";

export const registerUser = (data) => {
  return axiosInstance.post("/auth/register", data);
};

export const loginUser = (data) => {
  return axiosInstance.post("/auth/login", data);
};

export const forgotPassword = (data) => {
  return axiosInstance.post("/auth/forgot-password", data);
};

export const resetPassword = (token, data) => {
  return axiosInstance.post("/auth/reset-password", { token, ...data });
};

export const getProfile = () => {
  return axiosInstance.get("/auth/profile");
};

export const logoutUser = () => {
  return axiosInstance.post("/auth/logout");
};