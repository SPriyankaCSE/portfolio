function Hero() {
  return (
    <section id="home"
      style={{
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        textAlign: "center"
      }}
    >
      <img
        src="https://via.placeholder.com/150"
        alt="profile"
        style={{
          borderRadius: "50%",
          marginBottom: "20px"
        }}
      />

      <h1 style={{ fontSize: "40px" }}>Hi, I'm Priyanka S</h1>

      <p style={{ fontSize: "20px", marginTop: "10px" }}>
        Aspiring Java & Full Stack Developer
      </p>

      <button
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          border: "none",
          backgroundColor: "#333",
          color: "white",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        View My Projects
      </button>
    </section>
  );
}

export default Hero;