import apiClient, { SRC_BASE_URL } from "../apiClient";

export const TRACK_BASE_URL = `${SRC_BASE_URL}/track`;

export const trackApi = {
  getLocation: (params = {}) => apiClient.get("/track/get_location.php", { params }),
  addLocation: (payload) => apiClient.post("/track/add_location.php", payload),
  getAddress: (params = {}) => apiClient.get("/track/address.php", { params }),
};

export default trackApi;
