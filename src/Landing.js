import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  useEffect(() => {
    const hasVisited = localStorage.getItem("hasVisited");

    if (hasVisited) {
      // Already visited → go to login
      navigate("/login");
    } else {
      // First-time visit → go to register
      localStorage.setItem("hasVisited", "true");
      navigate("/register");
    }
  }, [navigate]);

  return <div>Loading...</div>;
}

export default Landing;
