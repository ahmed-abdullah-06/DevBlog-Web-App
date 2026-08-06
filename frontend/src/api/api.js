// Central place for all backend API calls
// this file is for frontend to call backend APIs, and it will be used in the frontend components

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

export function createPost(title, content, token) {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  return api.post("/api/posts", { title, content }, { headers });
}

export function getPost(id) {
  return api.get(`/api/posts/${id}`);
}

export default api;