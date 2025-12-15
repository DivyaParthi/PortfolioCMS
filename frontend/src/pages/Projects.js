import React, { useEffect, useState } from "react";
import { getProjects } from "../services/api";
import "./Public.css";


function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  return (
    <div className="public-page">
      <h1>Projects</h1>

      {projects.length === 0 && <p>No projects yet</p>}

      {projects.map((p) => (
        <div key={p._id} className="card">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <a href={p.link} target="_blank" rel="noreferrer">
            View Project
          </a>
        </div>
      ))}
    </div>
  );
}

export default Projects;
