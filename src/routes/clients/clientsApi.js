import apiClient, { SRC_BASE_URL } from "../apiClient";

export const CLIENTS_BASE_URL = `${SRC_BASE_URL}/clients`;

export const clientsApi = {
  getClients: (params = {}) => apiClient.get("/clients/clients.php", { params }),
  saveClient: (payload) => apiClient.post("/clients/clients.php", payload),
  updateClient: (payload) => apiClient.put("/clients/clients.php", payload),
  deleteClient: (params = {}) => apiClient.delete("/clients/clients.php", { params }),
};

export default clientsApi;
