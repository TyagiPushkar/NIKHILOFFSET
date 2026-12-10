import apiClient, { SRC_BASE_URL } from "../apiClient";

export const MENU_BASE_URL = `${SRC_BASE_URL}/menu`;

export const menuApi = {
  getMenu: (params = {}) => apiClient.get("/menu/get_menu.php", { params }),
  addMenus: (payload) => apiClient.post("/menu/add_menus.php", payload),
  getCheckpoints: (params = {}) => apiClient.get("/menu/get_checkpoints.php", { params }),
  addCheckpoints: (payload) => apiClient.post("/menu/add_checkpoints.php", payload),
  getTypes: (params = {}) => apiClient.get("/menu/get_types.php", { params }),
  getTypeExt: (params = {}) => apiClient.get("/menu/get_type_ext.php", { params }),
  getSupportEngineer: (params = {}) => apiClient.get("/menu/get_support_engineer.php", { params }),
  getTemp: (params = {}) => apiClient.get("/menu/get_temp.php", { params }),
  getTempNew: (params = {}) => apiClient.get("/menu/get_temp_new.php", { params }),
  getTempDraft: (params = {}) => apiClient.get("/menu/get_temp_draft.php", { params }),
  getTransaction: (params = {}) => apiClient.get("/menu/get_transaction.php", { params }),
  getTransactionDtl: (params = {}) => apiClient.get("/menu/get_transaction_dtl.php", { params }),
  addTransaction: (payload) => apiClient.post("/menu/add_transaction.php", payload),
  editTransaction: (payload) => apiClient.post("/menu/edit_transaction.php", payload),
  updateTransaction: (payload) => apiClient.post("/menu/update_transaction.php", payload),
  updatePaymentReceived: (payload) => apiClient.post("/menu/update_payment_received.php", payload),
  addImage: (payload, config = {}) => apiClient.post("/menu/add_image.php", payload, config),
  editImage: (payload, config = {}) => apiClient.post("/menu/edit_image.php", payload, config),
  updateImage: (payload, config = {}) => apiClient.post("/menu/update_image.php", payload, config),
};

export default menuApi;
