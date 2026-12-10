import apiClient, { SRC_BASE_URL } from "../apiClient";

export const POLICY_BASE_URL = `${SRC_BASE_URL}/policy`;

export const policyApi = {
  viewPolicy: (params = {}) => apiClient.get("/policy/view_policy.php", { params }),
  addPolicy: (payload, config = {}) => apiClient.post("/policy/add_policy.php", payload, config),
  disablePolicy: (payload) => apiClient.post("/policy/disable_policy.php", payload),
};

export default policyApi;
