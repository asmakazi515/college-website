import React from "react";
import csIcon from "../assets/cs.png"; // Computer Science icon
import eeIcon from "../assets/ee.png"; // Electronics icon
import mechIcon from "../assets/mech.png"; // Mechanical icon
import archIcon from "../assets/arch.png"; // Architecture icon
import firstIcon from "../assets/first.png"; // First Year icon
import dsIcon from "../assets/ds.png"; // Data Science icon
import aiIcon from "../assets/ai.png"; // AIML icon
import civilIcon from "../assets/civil.png"; // Civil icon

function Departments() {
  const departments = [
    { name: "First Year", icon: firstIcon, link: "/first" },
    { name: "Computer Science & Engineering", icon: csIcon, link: "/cs" },
    { name: "Computer Science & Engineering(Data Science)", icon: dsIcon, link: "/ds" },
    { name: "Computer Science & Engineering(AIML)", icon: aiIcon, link: "/ai" },
    { name: "Electronics & Telecommunication", icon: eeIcon, link: "/ee" },
    { name: "Mechanical Engineering", icon: mechIcon, link: "/mech" },
    { name: "Civil Engineering", icon: civilIcon, link: "/civil" },
    { name: "Architecture", icon: archIcon, link: "/arch" },
    // Add more departments here
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Our Departments / Courses</h2>
      <div style={styles.grid}>
        {departments.map((dept, index) => (
          <a href={dept.link} key={index} style={styles.card}>
            <img src={dept.icon} alt={dept.name} style={styles.icon} />
            <p style={styles.name}>{dept.name}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 20px",
    maxWidth: "1000px",
    margin: "0 auto",
    textAlign: "center",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "30px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },
  card: {
    textDecoration: "none",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    transition: "transform 0.3s",
    color: "#333",
  },
  icon: {
    width: "80px",
    height: "80px",
    objectFit: "contain",
    marginBottom: "10px",
  },
  name: {
    fontSize: "16px",
    fontWeight: "bold",
  },
};

export default Departments;
