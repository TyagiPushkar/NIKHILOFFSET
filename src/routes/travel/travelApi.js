import apiClient, { SRC_BASE_URL } from "../apiClient";

export const TRAVEL_BASE_URL = `${SRC_BASE_URL}/travel`;

export const travelApi = {
  getTravel: (params = {}) => apiClient.get("/travel/get_travel.php", { params }),
  applyTravel: (payload) => apiClient.post("/travel/apply_travel.php", payload),
  updateStatus: (payload) => apiClient.post("/travel/update_status.php", payload),
};

export default travelApi;
