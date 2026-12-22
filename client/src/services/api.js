export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("sahaaya_token");
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || "Something went wrong");
    error.errors = data.errors;
    throw error;
  }
  return data;
}

export const api = {
  getResources: () => request("/resources"),
  getResource: (id) => request(`/resources/${id}`),
  registerUser: (name, email, password) => request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password })
  }),
  loginUser: (email, password) => request("/auth/user/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  }),
  getMyProfile: () => request("/users/me"),
  updateMyProfile: (profile) => request("/users/me", {
    method: "PATCH",
    body: JSON.stringify(profile)
  }),
  getMyBookmarks: () => request("/users/me/bookmarks"),
  addBookmark: (resourceId) => request("/users/me/bookmarks", {
    method: "POST",
    body: JSON.stringify({ resourceId })
  }),
  removeBookmark: (resourceId) => request(`/users/me/bookmarks/${resourceId}`, { method: "DELETE" }),
  getFeedbackAverage: () => request("/feedback/average"),
  submitFeedback: (feedback) => request("/feedback", {
    method: "POST",
    body: JSON.stringify(feedback)
  }),
  getMyFeedback: () => request("/feedback/mine"),
  getAllFeedback: () => request("/feedback/admin"),
  updateFeedbackReview: (id, review) => request(`/feedback/admin/${id}`, {
    method: "PATCH",
    body: JSON.stringify(review)
  }),
  getUserCount: () => request("/users/count"),
  login: (email, password) => request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  }),
  createResource: (resource) => request("/resources", {
    method: "POST",
    body: JSON.stringify(resource)
  }),
  updateResource: (id, resource) => request(`/resources/${id}`, {
    method: "PUT",
    body: JSON.stringify(resource)
  }),
  deleteResource: (id) => request(`/resources/${id}`, { method: "DELETE" })
};
