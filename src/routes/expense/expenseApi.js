import apiClient, { SRC_BASE_URL } from "../apiClient";

export const EXPENSE_BASE_URL = `${SRC_BASE_URL}/expense`;
export const EXPENSE_UPLOADS_URL = `${SRC_BASE_URL}/expense/uploads`;

export const expenseApi = {
  getExpense: (params = {}) => apiClient.get("/expense/get_expense.php", { params }),
  applyExpense: (payload, config = {}) => apiClient.post("/expense/apply_expense.php", payload, config),
  updateExpense: (payload) => apiClient.post("/expense/update_expense.php", payload),
};

export default expenseApi;
