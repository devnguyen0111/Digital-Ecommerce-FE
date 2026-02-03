// API Endpoints Configuration
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Authentication Endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  LOGOUT: "/auth/logout",
  REFRESH_TOKEN: "/auth/refresh-token",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  VERIFY_EMAIL: "/auth/verify-email",
};

// User Endpoints
export const USER_ENDPOINTS = {
  PROFILE: "/users/profile",
  UPDATE_PROFILE: "/users/profile",
  CHANGE_PASSWORD: "/users/change-password",
  LIST: "/users",
  GET_BY_ID: (id) => `/users/${id}`,
  UPDATE: (id) => `/users/${id}`,
  DELETE: (id) => `/users/${id}`,
};

// Product Endpoints
export const PRODUCT_ENDPOINTS = {
  LIST: "/products",
  GET_BY_ID: (id) => `/products/${id}`,
  CREATE: "/products",
  UPDATE: (id) => `/products/${id}`,
  DELETE: (id) => `/products/${id}`,
  REVIEWS: (id) => `/products/${id}/reviews`,
  ADD_REVIEW: (id) => `/products/${id}/reviews`,
};

// Order Endpoints
export const ORDER_ENDPOINTS = {
  LIST: "/orders",
  GET_BY_ID: (id) => `/orders/${id}`,
  CREATE: "/orders",
  UPDATE_STATUS: (id) => `/orders/${id}/status`,
  CANCEL: (id) => `/orders/${id}/cancel`,
  MY_ORDERS: "/orders/my-orders",
};

// Wallet Endpoints
export const WALLET_ENDPOINTS = {
  BALANCE: "/wallet/balance",
  TRANSACTIONS: "/wallet/transactions",
  DEPOSIT: "/wallet/deposit",
  WITHDRAW: "/wallet/withdraw",
};

// Coupon Endpoints
export const COUPON_ENDPOINTS = {
  LIST: "/coupons",
  GET_BY_ID: (id) => `/coupons/${id}`,
  CREATE: "/coupons",
  UPDATE: (id) => `/coupons/${id}`,
  DELETE: (id) => `/coupons/${id}`,
  VALIDATE: "/coupons/validate",
  APPLY: "/coupons/apply",
};

// Payment Endpoints
export const PAYMENT_ENDPOINTS = {
  CREATE_PAYMENT: "/payments/create",
  VERIFY_PAYMENT: "/payments/verify",
  PAYOS_CALLBACK: "/payments/payos/callback",
  PAYMENT_HISTORY: "/payments/history",
};

// Support Ticket Endpoints
export const TICKET_ENDPOINTS = {
  LIST: "/tickets",
  GET_BY_ID: (id) => `/tickets/${id}`,
  CREATE: "/tickets",
  UPDATE: (id) => `/tickets/${id}`,
  UPDATE_STATUS: (id) => `/tickets/${id}/status`,
  ADD_MESSAGE: (id) => `/tickets/${id}/messages`,
  MY_TICKETS: "/tickets/my-tickets",
};

// Cart Endpoints
export const CART_ENDPOINTS = {
  GET: "/cart",
  ADD_ITEM: "/cart/items",
  UPDATE_ITEM: (itemId) => `/cart/items/${itemId}`,
  REMOVE_ITEM: (itemId) => `/cart/items/${itemId}`,
  CLEAR: "/cart/clear",
};
