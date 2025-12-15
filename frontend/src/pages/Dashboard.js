import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  getProjects,
  addProject,
  getBlogs,
  addBlog
} from "../services/api";
import Sidebar from "../components/Sidebar";
import "./Dashboard.css";


function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [projects, setProjects] = useState([]);
  const [blogs, setBlogs] = useState([]);

  const [project, setProject] = useState({
    title: "",
    description: "",
    link: "",
  });

  const [blog, setBlog] = useState({
    title: "",
    content: "",
  });

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  // 🔹 Redirect if not logged in
  useEffect(() => {
    if (!token) navigate("/");
  }, [navigate, token]);

  // 🔹 Fetch projects
  const fetchProjects = useCallback(async () => {
    const data = await getProjects(token);
    setProjects(data);
  }, [token]);

  // 🔹 Fetch blogs
  const fetchBlogs = useCallback(async () => {
    const data = await getBlogs();
    setBlogs(data);
  }, []);

  useEffect(() => {
    fetchProjects();
    fetchBlogs();
  }, [fetchProjects, fetchBlogs]);

  // 🔹 Add project
  const handleAddProject = async (e) => {
    e.preventDefault();
    await addProject(project, token);
    setProject({ title: "", description: "", link: "" });
    fetchProjects();
  };

  // 🔹 Add blog
  const handleAddBlog = async (e) => {
    e.preventDefault();
    await addBlog(blog, token);
    setBlog({ title: "", content: "" });
    fetchBlogs();
  };

  // 🔹 Theme toggle
  const toggleTheme = () => {
    const newTheme = !darkMode;
    setDarkMode(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <div className={`dashboard ${darkMode ? "dark" : ""}`}>
      <Sidebar darkMode={darkMode} toggleTheme={toggleTheme} />

      <div className="dashboard-content">
        <h1>Admin Dashboard</h1>

        {/* ADD PROJECT */}
        <section>
          <h2>Add Project</h2>
          <form onSubmit={handleAddProject}>
            <input
              placeholder="Project Title"
              value={project.title}
              onChange={(e) =>
                setProject({ ...project, title: e.target.value })
              }
              required
            />
            <textarea
              placeholder="Project Description"
              value={project.description}
              onChange={(e) =>
                setProject({ ...project, description: e.target.value })
              }
              required
            />
            <input
              placeholder="Project Link"
              value={project.link}
              onChange={(e) =>
                setProject({ ...project, link: e.target.value })
              }
              required
            />
            <button>Add Project</button>
          </form>
        </section>

        {/* PROJECT LIST */}
        <section>
          <h2>Projects</h2>
          {projects.length === 0 ? (
            <p>No projects available</p>
          ) : (
            projects.map((p) => <p key={p._id}>{p.title}</p>)
          )}
        </section>

        {/* ADD BLOG */}
        <section>
          <h2>Add Blog</h2>
          <form onSubmit={handleAddBlog}>
            <input
              placeholder="Blog Title"
              value={blog.title}
              onChange={(e) =>
                setBlog({ ...blog, title: e.target.value })
              }
              required
            />
            <textarea
              placeholder="Blog Content"
              value={blog.content}
              onChange={(e) =>
                setBlog({ ...blog, content: e.target.value })
              }
              required
            />
            <button>Add Blog</button>
          </form>
        </section>

        {/* BLOG LIST */}
        <section>
          <h2>Blogs</h2>
          {blogs.length === 0 ? (
            <p>No blogs available</p>
          ) : (
            blogs.map((b) => <p key={b._id}>{b.title}</p>)
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
