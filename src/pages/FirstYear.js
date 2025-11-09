import React from "react";
import staffImage from "../assets/firstyear-staff.jpg"; // ✅ Add your image in src/assets/

function FirstYear() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Under Graduate Programme</h1>

      <table style={styles.table}>
        <tbody>
          <tr>
            <td style={styles.label}>Program offered</td>
            <td style={styles.value}>First Year B. Tech</td>
          </tr>
          <tr>
            <td style={styles.label}>Year of Establishment</td>
            <td style={styles.value}>1984</td>
          </tr>
          <tr>
            <td style={styles.label}>Duration</td>
            <td style={styles.value}>4 years</td>
          </tr>
        </tbody>
      </table>

      <h2 style={styles.subtitle}>Key Highlights of Department</h2>
      <ul style={styles.list}>
        <li>
          First Year Engineering Department is for taking care of the first-year students.
        </li>
        <li>
          Department contributes to laying a foundation of Engineering and preparing students for their careers.
        </li>
        <li>
          It imparts knowledge in Basic Sciences, Engineering Sciences, Core Courses, Vocational and Skill Enhancement, Indian Knowledge System, and more.
        </li>
        <li>
          Rural/Social Internship and F.Y. Capstone Project are mandatory courses.
        </li>
        <li>
          Every semester includes 40 hours of Fundamentals of Aptitude and Technical Training for all first-year students.
        </li>
        <li>
          The department has 30 faculty members — 9 with Ph.D. and 19 pursuing Ph.D. from esteemed universities.
        </li>
        <li>
          Equipped laboratories: Applied Physics, Applied Chemistry, Language, Design Thinking, Programming, Civil, Electrical & Electronics, CAD Labs, and more.
        </li>
        <li>
          Liberal Learning Courses: Coding, Adventure, Art & Craft, Photography, Film Making, Music, Dance, Guitar, Yoga, Meditation, Interior Design, etc.
        </li>
        <li>
          The department believes in contributing to the image of D.Y. Patil College of Engineering and Technology, Kolhapur, with hard work and sincerity.
        </li>
      </ul>

      {/* ✅ Staff Section */}
      <div style={styles.staffSection}>
        <h2 style={styles.subtitle}>Our Esteemed Faculty</h2>
        <img
          src={staffImage}
          alt="First Year Department Staff"
          style={styles.staffImage}
        />
        <p style={styles.caption}>
          Dedicated faculty members who guide, mentor, and inspire first-year students.
        </p>
      </div>

      <button style={styles.button} onClick={() => window.history.back()}>
        ← Back to Home
      </button>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    padding: "30px",
    maxWidth: "900px",
    margin: "0 auto",
    textAlign: "left",
    lineHeight: "1.6",
  },
  title: {
    color: "#0d6efd",
    textAlign: "center",
    marginBottom: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "30px",
  },
  label: {
    fontWeight: "bold",
    padding: "10px",
    width: "40%",
    backgroundColor: "#f8f9fa",
    border: "1px solid #ddd",
  },
  value: {
    padding: "10px",
    border: "1px solid #ddd",
  },
  subtitle: {
    color: "#333",
    marginBottom: "10px",
    textAlign: "center",
  },
  list: {
    paddingLeft: "20px",
    marginBottom: "40px",
  },
  staffSection: {
    textAlign: "center",
    marginTop: "50px",
  },
  staffImage: {
    width: "90%",
    maxWidth: "800px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  },
  caption: {
    marginTop: "10px",
    color: "#555",
    fontStyle: "italic",
  },
  button: {
    marginTop: "40px",
    display: "block",
    marginLeft: "auto",
    marginRight: "auto",
    backgroundColor: "#0d6efd",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default FirstYear;
