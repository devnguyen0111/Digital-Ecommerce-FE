import apiClient from "./apiClient";
import { PRODUCT_ENDPOINTS } from "../constants/apiEndpoints";

export const productService = {
  // Get all products
  getAllProducts: async (params) => {
    const response = await apiClient.get(PRODUCT_ENDPOINTS.LIST, { params });
    return response.data;
  },

  // Get product by ID
  getProductById: async (id) => {
    const response = await apiClient.get(PRODUCT_ENDPOINTS.GET_BY_ID(id));
    return response.data;
  },

  // Create product (admin/staff)
  createProduct: async (productData) => {
    const response = await apiClient.post(
      PRODUCT_ENDPOINTS.CREATE,
      productData,
    );
    return response.data;
  },

  // Update product (admin/staff)
  updateProduct: async (id, productData) => {
    const response = await apiClient.put(
      PRODUCT_ENDPOINTS.UPDATE(id),
      productData,
    );
    return response.data;
  },

  // Delete product (admin)
  deleteProduct: async (id) => {
    const response = await apiClient.delete(PRODUCT_ENDPOINTS.DELETE(id));
    return response.data;
  },

  // Get product reviews
  getReviews: async (id, params) => {
    const response = await apiClient.get(PRODUCT_ENDPOINTS.REVIEWS(id), {
      params,
    });
    return response.data;
  },

  // Add product review
  addReview: async (id, reviewData) => {
    const response = await apiClient.post(
      PRODUCT_ENDPOINTS.ADD_REVIEW(id),
      reviewData,
    );
    return response.data;
  },
};
