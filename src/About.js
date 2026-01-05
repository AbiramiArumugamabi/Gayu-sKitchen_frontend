import React from "react";
import foodadout from "./foodadout.jpg";

function About() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        padding: "50px",
        flexWrap: "wrap",
        backgroundColor: "#fff",
      }}
    >
      
      <div style={{ flex: "1", textAlign: "center" }}>
        <img
          src={foodadout}
          alt="Food"
          style={{
            width: "450px",
            height: "450px",
            borderRadius: "70%",
            objectFit: "cover",
            boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
          }}
        />
      </div>

    
      <div style={{ flex: "1", maxWidth: "600px" }}>
        <h4 style={{ color: "green", marginBottom: "10px" }}>About Us</h4>
        <h2 style={{ color: "#062d5c", margin: "5px 0" }}>Why Choose Us?</h2>
        <h2 style={{ color: "#0a7cc1", marginBottom: "20px" }}>
          Best Food In The Country
        </h2>

        <p style={{ color: "#555", lineHeight: "1.8", marginBottom: "20px" }}>
          Our restaurant is dedicated to serving freshly prepared meals with rich flavors that make every bite memorable. 
          From sizzling appetizers to delightful desserts, every dish is crafted with passion and quality ingredients. 
          Whether you’re dining with family, friends, or colleagues, we promise an experience filled with great food, 
          warm hospitality, and a cozy ambiance that makes you feel at home.
        </p>

        
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "15px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              background: "#f5f5f5",
              padding: "10px 20px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            🚚 Free Delivery
          </div>
          <div
            style={{
              background: "#f5f5f5",
              padding: "10px 20px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            💳 Easy Payments
          </div>
          <div
            style={{
              background: "#f5f5f5",
              padding: "10px 20px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            📞 24/7 Service
          </div>
        </div>

        
        <button
          style={{
            backgroundColor: "#0a7cc1",
            color: "#fff",
            border: "none",
            padding: "12px 25px",
            borderRadius: "8px",
            fontSize: "15px",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
        >
          Learn More
        </button>
      </div>
    </div>
  );
}

export default About;