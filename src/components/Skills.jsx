function Skills() {
  const skills = [
    "Java",
    "Python",
    "React",
    "Machine Learning",
    "SQL",
    "Git",
    "HTML",
    "CSS"
  ];

  return (
    <section id="skills"
      style={{
        padding: "80px 20px",
        backgroundColor: "#ffffff",
        textAlign: "center"
      }}
    >
      <h2 style={{ fontSize: "36px", marginBottom: "40px" }}>Skills</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "20px",
          maxWidth: "800px",
          margin: "0 auto"
        }}
      >
        {skills.map((skill, index) => (
          <div key={index} style={skillCard}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

const skillCard = {
  padding: "20px",
  backgroundColor: "#f5f5f5",
  borderRadius: "10px",
  fontSize: "18px",
  fontWeight: "500",
  boxShadow: "0 3px 8px rgba(0,0,0,0.1)"
};

export default Skills;