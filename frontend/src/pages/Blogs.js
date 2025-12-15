import React, { useEffect, useState } from "react";
import { getBlogs } from "../services/api";
import "./Public.css";


function Blogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    getBlogs().then(setBlogs);
  }, []);

  return (
    <div className="public-page">
      <h1>Blogs</h1>

      {blogs.length === 0 && <p>No blogs yet</p>}

      {blogs.map((b) => (
        <div key={b._id} className="card">
          <h3>{b.title}</h3>
          <p>{b.content}</p>
        </div>
      ))}
    </div>
  );
}

export default Blogs;
