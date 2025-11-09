import React from "react";
import logo from "../assets/logo.png"; // Place your college logo here in src/assets folder
import icon from "../assets/college-icon.jpg"; // Optional icon image
import college from "../assets/college.jpeg"; // Optional college image
import Departments from "../components/Departments";
import QuickFacts from "../components/QuickFacts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import CampusGallery from "../components/campusGallery";
import ClubsSection from "../components/ClubsSection";

function Home() {
  return (
    <div style={styles.container}>
      {/* Header with Logo and College Name */}
      <header style={styles.header}>
        <img src={college} alt="D.Y. Patil College image" style={styles.college} />
        <h1 style={styles.collegeName}>
          D. Y. Patil College of Engineering & Technology
        </h1>
      </header>

      {/* Hero Section / Motto */}
      <section style={styles.hero}>
        <h2 style={styles.heroTitle}>
          Earn Bachelors in Engineering, and get ready to help solve the world’s greatest challenges
        </h2>
        <p style={styles.heroText}>
          Roll up your sleeves and work alongside the brightest students, recognized teachers, and expert industry partners.
        </p>
      </section>

      <CampusGallery />
      {/* Components */}
      <Departments />
      <QuickFacts />
      <ClubsSection />

      


      {/* College Location Section */}
{/* College Location Section */}
<section style={styles.mapSection}>
  <h2 style={styles.mapTitle}>Our Location</h2>
  <div style={styles.mapContainer}>
    <iframe
      title="DY Patil College Location"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3820.8948971227114!2d74.23795497461332!3d16.732095221353!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1008d2532b153%3A0xa154d05f5c9250ae!2sD.%20Y.%20Patil%20College%20Of%20Engineering%20%26%20Technology!5e0!3m2!1sen!2sin!4v1762601949854!5m2!1sen!2sin"
      width="100%"
      height="400"
      style={{ border: 0, borderRadius: "10px" }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>

  {/* Optional Button to open in Google Maps */}
  <a
    href="https://goo.gl/maps/XBZDNbW3FQWmE3VQ6"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: "inline-block",
      marginTop: "15px",
      color: "#fff",
      backgroundColor: "#0d6efd",
      padding: "10px 20px",
      borderRadius: "6px",
      textDecoration: "none",
    }}
  >
    📍 View on Google Maps
  </a>
</section>
{/* College Details Section */}
      <section style={styles.details}>
        <p style={styles.detailText}><strong>DTE CODE :</strong> 6250</p>
        <p style={styles.detailText}><strong>D.Y. Patil College of Engineering & Technology</strong></p>
        <p style={styles.detailText}>Kasaba Bawada, Kolhapur.</p>
        <p style={styles.detailText}>An Autonomous Institute</p>
        <p style={styles.detailText}>
          Approved by AICTE, DTE-Govt of Maharashtra and affiliated to Shivaji University
        </p>
      </section>

      {/* 🌐 Social Media Links */}
      <footer style={styles.footer}>
        <h3 style={styles.followTitle}>Follow Us</h3>
        <div style={styles.socialIcons}>
          <a
            href="https://www.facebook.com/dypcetkolhapur/"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.iconLink}
          >
            <FontAwesomeIcon icon={faFacebook} />
          </a>
         
          <a
            href="https://www.instagram.com/dypcet_official/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.iconLink}
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a
            href="https://www.linkedin.com/school/d.-y.-patil-college-of-engineering-&-technology-kasaba-bawada/posts/?feedView=all"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.iconLink}
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a
            href="https://www.youtube.com/c/DYPCETKasabaBawadaKolhapur"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.iconLink}
          >
            <FontAwesomeIcon icon={faYoutube} />
          </a>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    padding: "20px",
  },
  header: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "40px",
  },
  logo: {
    width: "120px",
    height: "120px",
    objectFit: "contain",
    marginBottom: "15px",
  },
  collegeName: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#0d6efd",
  },
  hero: {
    backgroundColor: "#f0f8ff",
    padding: "30px 20px",
    borderRadius: "10px",
    marginBottom: "40px",
  },
  heroTitle: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#333",
  },
  heroText: {
    fontSize: "16px",
    color: "#555",
  },
  details: {
    marginTop: "20px",
  },
  detailText: {
    fontSize: "16px",
    color: "#444",
    marginBottom: "5px",
  },
  footer: {
    marginTop: "50px",
    padding: "20px 0",
    backgroundColor: "#f8f9fa",
    borderTop: "2px solid #eee",
  },
  followTitle: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#333",
  },
  socialIcons: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    fontSize: "24px",
  },
  iconLink: {
    color: "#555",
    transition: "color 0.3s",
    textDecoration: "none",
  },
  

  mapSection: {
  marginTop: "50px",
  textAlign: "center",
},
mapTitle: {
  fontSize: "24px",
  fontWeight: "bold",
  color: "#0d6efd",
  marginBottom: "20px",
},
mapContainer: {
  maxWidth: "900px",
  margin: "0 auto",
},

  container: {
    textAlign: "center",
    marginTop: "20px",
  },
  college: {
    width: "450px", // increased size
    height: "auto",
    // borderRadius: "px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
  },



};

export default Home;
