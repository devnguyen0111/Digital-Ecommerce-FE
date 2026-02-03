import { jwtDecode } from "jwt-decode";

// Decode JWT token
export const decodeToken = (token) => {
  try {
    return jwtDecode(token);
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};

// Check if token is expired
export const isTokenExpired = (token) => {
  try {
    const decoded = decodeToken(token);
    if (!decoded || !decoded.exp) return true;

    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
  } catch (error) {
    return true;
  }
};

// Get token expiration time
export const getTokenExpirationTime = (token) => {
  try {
    const decoded = decodeToken(token);
    return decoded?.exp ? decoded.exp * 1000 : null;
  } catch (error) {
    return null;
  }
};

// Check if token will expire soon (within 5 minutes)
export const isTokenExpiringSoon = (token, minutesThreshold = 5) => {
  try {
    const expirationTime = getTokenExpirationTime(token);
    if (!expirationTime) return true;

    const currentTime = Date.now();
    const timeUntilExpiration = expirationTime - currentTime;
    const thresholdMs = minutesThreshold * 60 * 1000;

    return timeUntilExpiration < thresholdMs;
  } catch (error) {
    return true;
  }
};
