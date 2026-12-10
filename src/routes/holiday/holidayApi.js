import apiClient, { SRC_BASE_URL } from "../apiClient";

export const HOLIDAY_BASE_URL = `${SRC_BASE_URL}/holiday`;

export const holidayApi = {
  viewHoliday: (params = {}) => apiClient.get("/holiday/view_holiday.php", { params }),
  addHoliday: (payload) => apiClient.post("/holiday/add_holiday.php", payload),
  editHoliday: (payload) => apiClient.post("/holiday/edit_holiday.php", payload),
};

export default holidayApi;
