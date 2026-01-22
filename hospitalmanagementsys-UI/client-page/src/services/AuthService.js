// src/services/AuthService.js
export const login = (username, password) => {
  // Encodes credentials for Basic Auth
  const token = btoa(`${username}:${password}`);
  localStorage.setItem("adminToken", token);
  return token;
};

export const getAuthHeader = () => {
  const token = localStorage.getItem("adminToken");
  return token ? { Authorization: `Basic ${token}` } : {};
};

export const logout = () => {
  localStorage.removeItem("adminToken");
};

export const isAuthenticated = () => {
  return localStorage.getItem("adminToken") !== null;
};
