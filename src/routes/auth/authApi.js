import apiClient, { SRC_BASE_URL } from "../apiClient";

export const AUTH_BASE_URL = `${SRC_BASE_URL}/auth`;

export const authApi = {
  webLogin: (payload) => apiClient.post("/auth/web_login.php", payload),
  forgetPassword: (payload) => apiClient.post("/auth/forget_password.php", payload),
  changePassword: (payload) => apiClient.post("/auth/change_password.php", payload),
};

export default authApi;
