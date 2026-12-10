import apiClient, { SRC_BASE_URL } from "../apiClient";

export const LIBRARY_BASE_URL = `${SRC_BASE_URL}/library`;

export const libraryApi = {
  listBooks: (params = {}) => apiClient.get("/library/list_book.php", { params }),
  getBook: (params = {}) => apiClient.get("/library/get_book.php", { params }),
  getAvailableBooks: (params = {}) => apiClient.get("/library/get_available_books.php", { params }),
  getSemBooks: (params = {}) => apiClient.get("/library/get_sem_books.php", { params }),
  getLibraryHistory: (params = {}) => apiClient.get("/library/get_library_history.php", { params }),
  getLibraryTransaction: (params = {}) => apiClient.get("/library/get_library_transaction.php", { params }),
  getLibraryDash: (params = {}) => apiClient.get("/library/library_dash.php", { params }),
  issueBook: (payload) => apiClient.post("/library/issue_book.php", payload),
  returnBook: (payload) => apiClient.post("/library/return_book.php", payload),
};

export default libraryApi;
