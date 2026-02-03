import apiClient from "./apiClient";
import { PAYMENT_ENDPOINTS } from "../constants/apiEndpoints";

export const paymentService = {
  // Create payment (PayOS)
  createPayment: async (paymentData) => {
    const response = await apiClient.post(
      PAYMENT_ENDPOINTS.CREATE_PAYMENT,
      paymentData,
    );
    return response.data;
  },

  // Verify payment
  verifyPayment: async (paymentId) => {
    const response = await apiClient.post(PAYMENT_ENDPOINTS.VERIFY_PAYMENT, {
      paymentId,
    });
    return response.data;
  },

  // Get payment history
  getPaymentHistory: async (params) => {
    const response = await apiClient.get(PAYMENT_ENDPOINTS.PAYMENT_HISTORY, {
      params,
    });
    return response.data;
  },
};
