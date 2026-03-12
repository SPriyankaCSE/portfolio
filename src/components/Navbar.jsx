function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "20px",
      backgroundColor: "#111",
      color: "white"
    }}>
      <h2>Priyanka</h2>

      <div style={{display: "flex", gap: "20px"}}>
        <a href="#home" style={{color: "white", textDecoration: "none"}}>Home</a>
        <a href="#about" style={{color: "white", textDecoration: "none"}}>About</a>
        <a href="#projects" style={{color: "white", textDecoration: "none"}}>Projects</a>
        <a href="#contact" style={{color: "white", textDecoration: "none"}}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
