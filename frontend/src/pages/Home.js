import React from "react";
import { Link } from "react-router-dom";
import "./Public.css";


function Home() {
  return (
    <div className="public-page">
      <h1>Hi, I'm Divya 👋</h1>
      <p>Full Stack Developer | React | Node.js | MongoDB</p>

      <div className="home-links">
        <Link to="/projects">View Projects</Link>
        <Link to="/blogs">Read Blogs</Link>
      </div>
    </div>
  );
}

export default Home;
