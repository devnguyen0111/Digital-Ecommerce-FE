import apiClient from "./apiClient";
import { ORDER_ENDPOINTS } from "../constants/apiEndpoints";

export const orderService = {
  // Get all orders (customer sees their own, admin sees all)
  getAllOrders: async (params) => {
    const response = await apiClient.get(ORDER_ENDPOINTS.LIST, { params });
    return response.data;
  },

  // Get my orders (customer)
  getMyOrders: async (params) => {
    const response = await apiClient.get(ORDER_ENDPOINTS.MY_ORDERS, { params });
    return response.data;
  },

  // Get order by ID
  getOrderById: async (id) => {
    const response = await apiClient.get(ORDER_ENDPOINTS.GET_BY_ID(id));
    return response.data;
  },

  // Create order
  createOrder: async (orderData) => {
    const response = await apiClient.post(ORDER_ENDPOINTS.CREATE, orderData);
    return response.data;
  },

  // Update order status (staff/manager)
  updateOrderStatus: async (id, status) => {
    const response = await apiClient.put(ORDER_ENDPOINTS.UPDATE_STATUS(id), {
      status,
    });
    return response.data;
  },

  // Cancel order
  cancelOrder: async (id, reason) => {
    const response = await apiClient.put(ORDER_ENDPOINTS.CANCEL(id), {
      reason,
    });
    return response.data;
  },
};
