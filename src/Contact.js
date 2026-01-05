function Contact() {
  return (
    <footer style={{ backgroundColor: "#1f1f20ff", color: "white", padding: "20px", textAlign: "center", marginTop: "30px" }}>
      <h3>Contact Us</h3>
      <p>Email: Gayuskitchen@example.com</p>
      <p>Phone: +91 6463871908</p>
      <p>Address: 74, Foodstreet, Adyar, Chennai, India</p>

      
      <div style={{ margin: "15px 0" }}>
        <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ color: "white", margin: "0 10px", fontSize: "20px" }}>
          <i className="fab fa-facebook"></i>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ color: "white", margin: "0 10px", fontSize: "20px" }}>
          <i className="fab fa-instagram"></i>
        </a>
        <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" style={{ color: "white", margin: "0 10px", fontSize: "20px" }}>
          <i className="fab fa-whatsapp"></i>
        </a>
      </div>

      <p style={{ marginTop: "15px", fontSize: "14px", color: "#bbb" }}>
        © 2025 The Celebration Event Organizer. All rights reserved.
      </p>
    </footer>
  );
}

export default Contact;