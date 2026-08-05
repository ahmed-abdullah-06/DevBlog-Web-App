// Central place for all backend API calls

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

export function signup(name, email, password) {
  return api.post("/api/auth/signup", { name, email, password });
}

export function login(email, password) {
  return api.post("/api/auth/login", { email, password });
}

export default api;