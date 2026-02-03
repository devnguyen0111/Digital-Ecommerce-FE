import apiClient from "./apiClient";
import { WALLET_ENDPOINTS } from "../constants/apiEndpoints";

export const walletService = {
  // Get wallet balance
  getBalance: async () => {
    const response = await apiClient.get(WALLET_ENDPOINTS.BALANCE);
    return response.data;
  },

  // Get wallet transactions
  getTransactions: async (params) => {
    const response = await apiClient.get(WALLET_ENDPOINTS.TRANSACTIONS, {
      params,
    });
    return response.data;
  },

  // Deposit money
  deposit: async (amount) => {
    const response = await apiClient.post(WALLET_ENDPOINTS.DEPOSIT, { amount });
    return response.data;
  },

  // Withdraw money
  withdraw: async (amount) => {
    const response = await apiClient.post(WALLET_ENDPOINTS.WITHDRAW, {
      amount,
    });
    return response.data;
  },
};
