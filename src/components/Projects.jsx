function Projects() {
  const projects = [
    {
      title: "Student Performance Prediction System",
      description:
        "A machine learning system that predicts student performance using academic data and provides analytics through a web dashboard.",
      tech: "Python, Flask, React, Machine Learning"
    },
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio website built to showcase projects, skills, and contact information.",
      tech: "React, Vite"
    }
  ];

  return (
    <section id="projects"
      style={{
        padding: "80px 20px",
        backgroundColor: "#f5f5f5",
        textAlign: "center"
      }}
    >
      <h2 style={{ fontSize: "36px", marginBottom: "40px" }}>Projects</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
          maxWidth: "900px",
          margin: "0 auto"
        }}
      >
        {projects.map((project, index) => (
          <div key={index} style={projectCard}>
            <h3>{project.title}</h3>

            <p style={{ marginTop: "10px" }}>{project.description}</p>

            <p style={{ marginTop: "10px", fontWeight: "bold" }}>
              Tech: {project.tech}
            </p>

            <button style={buttonStyle}>View Project</button>
          </div>
        ))}
      </div>
    </section>
  );
}

const projectCard = {
  padding: "25px",
  backgroundColor: "white",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

const buttonStyle = {
  marginTop: "15px",
  padding: "8px 16px",
  border: "none",
  backgroundColor: "#333",
  color: "white",
  borderRadius: "5px",
  cursor: "pointer"
};

export default Projects;