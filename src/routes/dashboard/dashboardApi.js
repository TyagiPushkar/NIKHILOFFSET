import apiClient, { SRC_BASE_URL } from "../apiClient";

export const DASHBOARD_BASE_URL = `${SRC_BASE_URL}/dashboard`;

export const dashboardApi = {
  getDashboard: (params = {}) => apiClient.get("/dashboard/dashboard.php", { params }),
};

export default dashboardApi;
