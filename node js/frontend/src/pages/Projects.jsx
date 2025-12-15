const Projects = () => {
  const projects = [
    { name: "Portfolio Website", description: "My personal portfolio website built with React." },
    { name: "Todo App", description: "A simple todo app with React and local storage." },
  ];

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>My Projects</h1>
      {projects.map((project, index) => (
        <div key={index} style={{ margin: "20px 0" }}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Projects;
