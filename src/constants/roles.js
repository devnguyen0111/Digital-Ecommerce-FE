// User Roles
export const USER_ROLES = {
  CUSTOMER: "user",
  STAFF: "staff",
  MANAGER: "manager",
  ADMIN: "admin",
};

// Role Permissions
export const ROLE_PERMISSIONS = {
  [USER_ROLES.CUSTOMER]: [
    "view_products",
    "purchase_products",
    "view_own_orders",
    "create_tickets",
    "manage_own_wallet",
  ],
  [USER_ROLES.STAFF]: [
    "view_products",
    "manage_products",
    "view_orders",
    "update_order_status",
    "view_tickets",
    "respond_to_tickets",
  ],
  [USER_ROLES.MANAGER]: [
    "view_products",
    "manage_products",
    "view_orders",
    "manage_orders",
    "view_tickets",
    "manage_tickets",
    "view_users",
    "manage_coupons",
    "view_reports",
  ],
  [USER_ROLES.ADMIN]: [
    "full_access",
    "manage_users",
    "manage_products",
    "manage_orders",
    "manage_tickets",
    "manage_coupons",
    "view_reports",
    "manage_settings",
  ],
};

// Check if user has permission
export const hasPermission = (userRole, permission) => {
  const permissions = ROLE_PERMISSIONS[userRole] || [];
  return (
    permissions.includes(permission) || permissions.includes("full_access")
  );
};

// Check if user has any of the specified roles
export const hasAnyRole = (userRole, allowedRoles) => {
  return allowedRoles.includes(userRole);
};

// Admin roles (staff, manager, admin)
export const ADMIN_ROLES = [
  USER_ROLES.STAFF,
  USER_ROLES.MANAGER,
  USER_ROLES.ADMIN,
];
