import apiClient, { SRC_BASE_URL } from "../apiClient";

export const TENDER_BASE_URL = `${SRC_BASE_URL}/tender`;

export const tenderApi = {
  getSancharTender: (params = {}) => apiClient.get("/tender/sanchar_tender.php", { params }),
  getTenderStations: (params = {}) => apiClient.get("/tender/tender_stations.php", { params }),
};

export default tenderApi;
