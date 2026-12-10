import apiClient, { SRC_BASE_URL } from "../apiClient";

export const SUPPORT_BASE_URL = `${SRC_BASE_URL}/support`;

export const supportApi = {
  getTicket: (params = {}) => apiClient.get("/support/get_ticket.php", { params }),
  getTickets: (params = {}) => apiClient.get("/support/get_tickets.php", { params }),
  createTicket: (payload) => apiClient.post("/support/create_ticket.php", payload),
};

export default supportApi;
