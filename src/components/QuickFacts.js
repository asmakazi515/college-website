import React from "react";

function QuickFacts() {
  const facts = [
    { label: "Total Students", value: "8000+" },
    { label: "Faculty Members", value: "300+" },
    { label: "UG & PG Programs", value: "10" },
    { label: "Placements", value: "95%" },
    { label: "Alumni Network", value: "10000+" },
    { label: "Research Centers", value: "2" },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Quick Facts & Highlights</h2>
      <div style={styles.grid}>
        {facts.map((fact, index) => (
          <div key={index} style={styles.card}>
            <p style={styles.value}>{fact.value}</p>
            <p style={styles.label}>{fact.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 20px",
    textAlign: "center",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "30px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#f0f8ff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
    transition: "transform 0.3s",
  },
  value: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#0d6efd",
    marginBottom: "10px",
  },
  label: {
    fontSize: "16px",
    color: "#333",
  },
};

export default QuickFacts;
