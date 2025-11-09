import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"; // Place your college logo in src/assets/logo.png

function Navbar() {
  return (
    <nav style={styles.nav}>
      {/* Logo + College Name */}
      <div style={styles.logoContainer}>
        <img src={logo} alt="D.Y. Patil College Logo" style={styles.logo} />
        <Link to="/" style={styles.collegeName}>
          D.Y. Patil College of Engineering and Technology
        </Link>
      </div>

      {/* Menu Links */}
      <div style={styles.menu}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>About</Link>
        <Link to="/register" style={styles.link}>Register</Link>
        {/* <Link className="nav-link" to="/clubs">Clubs</Link> */}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 30px",
    backgroundColor: "#0d6efd",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  logo: {
    width: "50px",
    height: "50px",
    objectFit: "contain",
  },
  collegeName: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "18px",
  },
  menu: {
    display: "flex",
    gap: "20px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
  },
};

export default Navbar;
