import apiClient, { SRC_BASE_URL } from "../apiClient";

export const DEALER_BASE_URL = `${SRC_BASE_URL}/dealer`;

export const dealerApi = {
  getDealers: (params = {}) => apiClient.get("/dealer/get_dealers.php", { params }),
  addDealers: (payload) => apiClient.post("/dealer/add_dealers.php", payload),
};

export default dealerApi;
