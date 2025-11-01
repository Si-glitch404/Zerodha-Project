// dashboard/src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3002/api", // your backend base URL
  // no withCredentials since we use Authorization header with token
});

export default api;
