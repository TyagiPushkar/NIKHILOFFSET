import apiClient, { SRC_BASE_URL } from "../apiClient";

export const SALARY_BASE_URL = `${SRC_BASE_URL}/salary`;

export const salaryApi = {
  getSalary: (params = {}) => apiClient.get("/salary/get_salary.php", { params }),
  getSalaryRecords: (params = {}) => apiClient.get("/salary/salary_records.php", { params }),
  getSalarySlip: (params = {}) => apiClient.get("/salary/salary_slip.php", { params }),
  calculateSalary: (params = {}) => apiClient.get("/salary/calculate_salary.php", { params }),
  addSalary: (payload) => apiClient.post("/salary/add_salary.php", payload),
};

export default salaryApi;
