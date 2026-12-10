import apiClient, { SRC_BASE_URL } from "../apiClient";

export const BUYER_BASE_URL = `${SRC_BASE_URL}/buyer`;

export const buyerApi = {
  getBuyerList: (params = {}) => apiClient.get("/buyer/buyer_list.php", { params }),
  addBuyer: (payload) => apiClient.post("/buyer/add_buyer.php", payload),
  updateBuyer: (payload) => apiClient.post("/buyer/update_buyer.php", payload),
  getContactStationList: (params = {}) => apiClient.get("/buyer/contact_station_list.php", { params }),
  addContactStation: (payload) => apiClient.post("/buyer/add_contact_station.php", payload),
  editContactStation: (payload) => apiClient.post("/buyer/edit_contact_station.php", payload),
};

export default buyerApi;
