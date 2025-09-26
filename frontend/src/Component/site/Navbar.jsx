import React from "react";
import { Link, useLocation } from "react-router-dom";
import heroImg from "../../assets/images/hero-illustration.png";

function Navbar() {
  const location = useLocation();
  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        {/* Brand with Logo */}
        <Link className="navbar-brand d-flex align-items-center fw-bold fs-4 text-primary" to="/">
          
          <img
            src={heroImg}
            alt="Logo"
            style={{ height: "40px", marginRight: "8px" }}
          />
          HealthNexus
        </Link>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/")}`} to="/">
                <i className="bi bi-house-door me-1"></i> Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/reg")}`} to="/reg">
                <i className="bi bi-person-plus me-1"></i> Register
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/login")}`} to="/login">
                <i className="bi bi-box-arrow-in-right me-1"></i> Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
