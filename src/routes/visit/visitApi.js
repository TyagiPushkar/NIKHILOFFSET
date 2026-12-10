import apiClient, { SRC_BASE_URL } from "../apiClient";

export const VISIT_BASE_URL = `${SRC_BASE_URL}/visit`;

export const visitApi = {
  getActiveVisits: (params = {}) => apiClient.get("/visit/get_active_visits.php", { params }),
  getVisitHistory: (params = {}) => apiClient.get("/visit/get_visit_history.php", { params }),
  createVisit: (payload) => apiClient.post("/visit/create_visit.php", payload),
  updateVisit: (payload) => apiClient.post("/visit/update_visit.php", payload),
  deleteVisit: (payload) => apiClient.post("/visit/delete_visit.php", payload),
};

export default visitApi;
