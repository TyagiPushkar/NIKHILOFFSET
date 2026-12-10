import apiClient, { SRC_BASE_URL } from "../apiClient";

export const ASSETS_BASE_URL = `${SRC_BASE_URL}/assets`;

export const assetsApi = {
  getAssets: (params = {}) => apiClient.get("/assets/get_asset.php", { params }),
  getIssueAssets: (params = {}) => apiClient.get("/assets/get_issue_asset.php", { params }),
  addAsset: (payload) => apiClient.post("/assets/add_asset.php", payload),
  issueAsset: (payload) => apiClient.post("/assets/issue_asset.php", payload),
  updateAssetStatus: (payload) => apiClient.post("/assets/update_asset_status.php", payload),
};

export default assetsApi;
