import apiClient, { SRC_BASE_URL } from "../apiClient";

export const EMPLOYEE_BASE_URL = `${SRC_BASE_URL}/employee`;

export const employeeApi = {
  listEmployees: (params = {}) => apiClient.get("/employee/list_employee.php", { params }),
  viewEmployee: (params = {}) => apiClient.get("/employee/view_employee.php", { params }),
  addEmployee: (payload, config = {}) => apiClient.post("/employee/add_employee.php", payload, config),
  editEmployee: (payload, config = {}) => apiClient.post("/employee/edit_employee.php", payload, config),
  disableEmployee: (payload) => apiClient.post("/employee/disable_employee.php", payload),
  getOffice: (params = {}) => apiClient.get("/employee/get_office.php", { params }),
  uploadEmployeeImage: (payload, config = {}) => apiClient.post("/employee/upload_employee_image.php", payload, config),
};

export default employeeApi;
