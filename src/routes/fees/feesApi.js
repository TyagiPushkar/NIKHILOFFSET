import apiClient, { SRC_BASE_URL } from "../apiClient";

export const FEES_BASE_URL = `${SRC_BASE_URL}/fees`;

export const feesApi = {
  getFeeStructure: (params = {}) => apiClient.get("/fees/get_fee_structure.php", { params }),
  addFeeStructure: (payload) => apiClient.post("/fees/add_fee_structure.php", payload),
  getStudentFeeStructure: (params = {}) => apiClient.get("/fees/get_student_fee_structure.php", { params }),
  addStudentFeeStructure: (payload) => apiClient.post("/fees/add_student_fee_structure.php", payload),
  getFeeTransaction: (params = {}) => apiClient.get("/fees/get_fee_transaction.php", { params }),
  addFeeTransaction: (payload) => apiClient.post("/fees/add_fee_transaction.php", payload),
};

export default feesApi;
