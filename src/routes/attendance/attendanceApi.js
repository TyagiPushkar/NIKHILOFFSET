import apiClient, { SRC_BASE_URL } from "../apiClient";

export const ATTENDANCE_BASE_URL = `${SRC_BASE_URL}/attendance`;

export const attendanceApi = {
  getAttendance: (params = {}) => apiClient.get("/attendance/get_attendance.php", { params }),
  getEmployeeAttendance: (params = {}) => apiClient.get("/attendance/get_employee_attendance.php", { params }),
  viewAttendance: (params = {}) => apiClient.get("/attendance/view_attendance.php", { params }),
  viewAttendanceNew: (params = {}) => apiClient.get("/attendance/view_attendance_new.php", { params }),
  getTodayAttendance: (params = {}) => apiClient.get("/attendance/get_today_attendance.php", { params }),
  getTodayAttendanceNew: (params = {}) => apiClient.get("/attendance/get_today_attendance_new.php", { params }),
  listEmployeeAttendance: (params = {}) => apiClient.get("/attendance/list_employee.php", { params }),
  getRegularise: (params = {}) => apiClient.get("/attendance/get_regularise.php", { params }),
  updateRegularise: (payload) => apiClient.post("/attendance/update_regularise.php", payload),
  markAttendance: (payload) => apiClient.post("/attendance/mark_attendance.php", payload),
};

export default attendanceApi;
