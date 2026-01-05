import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  // Check login status from localStorage
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const userEmail = localStorage.getItem("userEmail");

  // Logout function
  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">

        {/* Brand */}
        <Link className="navbar-brand" to="/">GAYU'S KITCHEN</Link>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">

          {/* Left Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link" to="/Home">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/service">Service</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/gallery">Gallery</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/review">Reviews</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>

            {/* Only visible if logged in */}
            {isLoggedIn && (
              <li className="nav-item">
                <Link className="nav-link" to="/booking">Booking</Link>
              </li>
            )}
          </ul>

          {/* Right Side */}
          <div className="d-flex align-items-center gap-3">

            {/* Show login, register, admin login if not logged in */}
            {!isLoggedIn && (
              <>
                <Link className="nav-link text-white" to="/login">Login</Link>
                <Link className="nav-link text-white" to="/register">Register</Link>
                <Link className="nav-link text-white" to="/Userlogin">Admin Login</Link>
              </>
            )}

            {/* Show user email + logout if logged in */}
            {isLoggedIn && (
              <>
                <span className="text-white small">{userEmail}</span>
                <button
                  onClick={logout}
                  className="btn btn-outline-light btn-sm"
                >
                  Logout
                </button>
              </>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
