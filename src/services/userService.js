import apiClient from "./apiClient";
import { USER_ENDPOINTS } from "../constants/apiEndpoints";

export const userService = {
  // Get user profile
  getProfile: async () => {
    const response = await apiClient.get(USER_ENDPOINTS.PROFILE);
    return response.data;
  },

  // Update user profile
  updateProfile: async (userData) => {
    const response = await apiClient.put(
      USER_ENDPOINTS.UPDATE_PROFILE,
      userData,
    );
    return response.data;
  },

  // Change password
  changePassword: async (currentPassword, newPassword) => {
    const response = await apiClient.put(USER_ENDPOINTS.CHANGE_PASSWORD, {
      currentPassword,
      newPassword,
    });
    return response.data;
  },

  // Get all users (admin/manager)
  getAllUsers: async (params) => {
    const response = await apiClient.get(USER_ENDPOINTS.LIST, { params });
    return response.data;
  },

  // Get user by ID (admin/manager)
  getUserById: async (id) => {
    const response = await apiClient.get(USER_ENDPOINTS.GET_BY_ID(id));
    return response.data;
  },

  // Update user (admin)
  updateUser: async (id, userData) => {
    const response = await apiClient.put(USER_ENDPOINTS.UPDATE(id), userData);
    return response.data;
  },

  // Delete user (admin)
  deleteUser: async (id) => {
    const response = await apiClient.delete(USER_ENDPOINTS.DELETE(id));
    return response.data;
  },
};
