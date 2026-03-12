function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "80px 20px",
        backgroundColor: "#f5f5f5",
        textAlign: "center"
      }}
    >
      <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Contact</h2>

      <p style={{ fontSize: "18px", marginBottom: "10px" }}>
        Email: padmapriyanka276@gmail.com
      </p>

      <p style={{ fontSize: "18px", marginBottom: "10px" }}>
        GitHub: 
        <a
          href="https://github.com/SPriyankaCSE"
          target="_blank"
          style={{ marginLeft: "5px" }}
        >
          View Profile
        </a>
      </p>

      <p style={{ fontSize: "18px" }}>
        LinkedIn:
        <a
          href="https://linkedin.com/in/priyanka-s-05"
          target="_blank"
          style={{ marginLeft: "5px" }}
        >
          Connect
        </a>
      </p>
    </section>
  );
}

export default Contact;