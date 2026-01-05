import React, { useEffect, useState } from "react";
import Outdoor from "./Outdoor.jpg";
import Inhouse from "./Inhouse.jpg";
import Customparty from "./Customparty.webp";
import Party from "./Party.webp";
import "./Service.css";

function Service() {
  const defaultServices = [
    { title: "Traditional Dishes", image: Outdoor },
    { title: "Main course", image: Inhouse },
    { title: "Starters & Appetizers", image: Customparty },
    { title: "Desserts & Beverages", image: Party },
  ];

  const [services, setServices] = useState([]);

  useEffect(() => {
    const storedServices = JSON.parse(localStorage.getItem("services"));
    if (storedServices && storedServices.length > 0) {
      setServices(storedServices);
    } else {
      setServices(defaultServices);
      localStorage.setItem("services", JSON.stringify(defaultServices));
    }
  }, []);

  return (
    <div style={{ marginTop: "40px", textAlign: "center" }}>
      <h3 style={{ fontSize: "40px" }}>What We Serve</h3>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        {services.map((service, index) => (
          <div className="card" style={{ width: "14rem" }} key={index}>
            <img
              style={{ width: "220px", height: "300px" }}
              src={service.image}
              className="card-img-top hover-img"
              alt={service.title}
            />
            <div className="card-body">
              <h5 className="card-title">{service.title}</h5>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Service;
