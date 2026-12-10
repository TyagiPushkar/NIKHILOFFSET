import apiClient, { SRC_BASE_URL } from "../apiClient";

export const LEAVE_BASE_URL = `${SRC_BASE_URL}/leave`;

export const leaveApi = {
  getLeave: (params = {}) => apiClient.get("/leave/get_leave.php", { params }),
  balanceLeave: (params = {}) => apiClient.get("/leave/balance_leave.php", { params }),
  applyLeave: (payload) => apiClient.post("/leave/apply_leave.php", payload),
  approveLeave: (payload) => apiClient.post("/leave/approve_leave.php", payload),
  updateLeave: (payload) => apiClient.post("/leave/update_leave.php", payload),
};

export default leaveApi;
