import apiClient, { SRC_BASE_URL } from "../apiClient";

export const TASK_BASE_URL = `${SRC_BASE_URL}/task`;

export const taskApi = {
  getTask: (payload = {}, params = {}) => apiClient.post("/task/get_task.php", payload, { params }),
  getTaskNew: (payload = {}, params = {}) => apiClient.post("/task/get_task_new.php", payload, { params }),
  getTaskAudit: (payload = {}, params = {}) => apiClient.post("/task/get_task_audit.php", payload, { params }),
  getTaskDetail: (params = {}) => apiClient.get("/task/get_task_detail.php", { params }),
  getProjectTask: (params = {}) => apiClient.get("/task/project_task.php", { params }),
  completeProject: (params = {}) => apiClient.get("/task/project_complete.php", { params }),
  addTask: (payload) => apiClient.post("/task/add_task.php", payload),
  editTask: (payload) => apiClient.post("/task/edit_task.php", payload),
  taskAction: (payload) => apiClient.post("/task/task_action.php", payload),
};

export default taskApi;
