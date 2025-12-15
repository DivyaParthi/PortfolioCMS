// Base API URL
const API_URL = "https://portfolio-cms-backend-lx3j.onrender.com/api";

// -------------------- AUTH --------------------

// Login admin
export const loginAdmin = async (data) => {
  return await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(async (res) => {
    if (!res.ok) throw new Error("Login failed");
    return res.json();
  });
};

// Register admin (if needed)
export const registerAdmin = async (data) => {
  return await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(async (res) => {
    if (!res.ok) throw new Error("Registration failed");
    return res.json();
  });
};

// -------------------- PROJECTS --------------------

// Get all projects
export const getProjects = async (token) => {
  return await fetch(`${API_URL}/projects`, {
    headers: { Authorization: `Bearer ${token}` },
  }).then(res => res.json());
};

// Add a new project
export const addProject = async (data, token) => {
  return await fetch(`${API_URL}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  }).then(res => res.json());
};

// -------------------- BLOGS --------------------

// Get all blogs
export const getBlogs = async () => {
  return await fetch(`${API_URL}/blogs`).then(res => res.json());
};

// Add a new blog
export const addBlog = async (data, token) => {
  return await fetch(`${API_URL}/blogs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  }).then(res => res.json());
};

// -------------------- CONTACT --------------------

// Send contact message
export const sendContact = async (data) => {
  return await fetch(`${API_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(res => res.json());
};
