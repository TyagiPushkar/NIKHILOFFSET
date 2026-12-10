import apiClient, { SRC_BASE_URL } from "../apiClient";

export const NOTIFICATION_BASE_URL = `${SRC_BASE_URL}/notification`;

export const notificationApi = {
  getNotification: (params = {}) => apiClient.get("/notification/get_notification.php", { params }),
  addNotification: (payload, config = {}) => apiClient.post("/notification/add_notification.php", payload, config),
};

export default notificationApi;
