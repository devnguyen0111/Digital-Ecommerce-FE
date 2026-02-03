// Order Status Constants
export const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
  REFUNDED: "refunded",
};

// Order Status Labels
export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]: {
    en: "Pending",
    vi: "Chờ xử lý",
  },
  [ORDER_STATUS.CONFIRMED]: {
    en: "Confirmed",
    vi: "Đã xác nhận",
  },
  [ORDER_STATUS.PROCESSING]: {
    en: "Processing",
    vi: "Đang xử lý",
  },
  [ORDER_STATUS.SHIPPED]: {
    en: "Shipped",
    vi: "Đang giao hàng",
  },
  [ORDER_STATUS.DELIVERED]: {
    en: "Delivered",
    vi: "Đã giao hàng",
  },
  [ORDER_STATUS.CANCELLED]: {
    en: "Cancelled",
    vi: "Đã hủy",
  },
  [ORDER_STATUS.REFUNDED]: {
    en: "Refunded",
    vi: "Đã hoàn tiền",
  },
};

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: "pending",
  PAID: "paid",
  FAILED: "failed",
  REFUNDED: "refunded",
};

// Ticket Status
export const TICKET_STATUS = {
  OPEN: "open",
  IN_PROGRESS: "in_progress",
  WAITING_CUSTOMER: "waiting_customer",
  RESOLVED: "resolved",
  CLOSED: "closed",
};

// Ticket Priority
export const TICKET_PRIORITY = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
  URGENT: "urgent",
};
