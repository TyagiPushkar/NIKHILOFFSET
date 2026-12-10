import axios from "axios";

const DEFAULT_LOCAL_URL = "http://localhost:8000";
const DEFAULT_LIVE_URL = "https://namami-infotech.com/NIKHILOFFSET";

export const API_ENV =
  process.env.REACT_APP_ENV ||
  (process.env.NODE_ENV === "production" ? "live" : "local");

export const API_BASE_URL = (
  process.env.REACT_APP_API_BASE_URL ||
  (API_ENV === "live" ? DEFAULT_LIVE_URL : DEFAULT_LOCAL_URL)
).replace(/\/+$/, "");

export const SRC_BASE_URL = `${API_BASE_URL}/src`;

export const apiClient = axios.create({
  baseURL: SRC_BASE_URL,
});

export const buildUrl = (path = "", params = {}) => {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${SRC_BASE_URL}${cleanPath}`;
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.append(key, value);
    }
  });
  const qs = searchParams.toString();
  return qs ? `${url}?${qs}` : url;
};

export default apiClient;
