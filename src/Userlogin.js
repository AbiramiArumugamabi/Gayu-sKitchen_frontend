import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Userlogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ Dummy admin user
  const dummyUsers = {
    "gayu@gmail.com": "gayu123"
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // ❌ Email not found
    if (!dummyUsers[email]) {
      alert("❌ Email not registered");
      return;
    }

    // ❌ Wrong password
    if (dummyUsers[email] !== password) {
      alert("❌ Incorrect password");
      return;
    }

    // ✅ Login success
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    alert("✅ Admin Login Successful");

    // 👉 Redirect to Admin Dashboard (AddService + Table)
    navigate("/admin-dashboard");
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "80px auto",
        padding: "25px",
        border: "1px solid #ccc",
        borderRadius: "8px"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Admin Login
      </h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "12px"
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#000",
            color: "#fff",
            border: "none",
            cursor: "pointer"
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Userlogin;
