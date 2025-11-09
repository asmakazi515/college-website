import React from "react";

function Architecture() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Architecture Department</h1>

      <table style={styles.table}>
        <tbody>
          <tr>
            <td style={styles.label}>Program offered</td>
            <td style={styles.value}>Bachelor of Architecture (B.Arch)</td>
          </tr>
          <tr>
            <td style={styles.label}>Year of Establishment</td>
            <td style={styles.value}>2001</td>
          </tr>
          <tr>
            <td style={styles.label}>Duration</td>
            <td style={styles.value}>5 years</td>
          </tr>
        </tbody>
      </table>

      <h2 style={styles.subtitle}>Key Highlights of Department</h2>
      <ul style={styles.list}>
        <li>Blends creativity, design, and structural understanding.</li>
        <li>Studios for design, modeling, and digital rendering.</li>
        <li>Exposure to real-world architectural projects and site visits.</li>
        <li>Focus on sustainable, green, and smart architectural design.</li>
        <li>Expert faculty and guest lectures by practicing architects.</li>
      </ul>

      <button style={styles.button} onClick={() => window.history.back()}>
        ← Back to Home
      </button>
    </div>
  );
}

const styles = { container: {
    fontFamily: "Arial, sans-serif",
    padding: "30px",
    maxWidth: "900px",
    margin: "0 auto",
    textAlign: "left",
    lineHeight: "1.6",
  },
  title: { color: "#0d6efd", textAlign: "center", marginBottom: "20px" },
  table: { width: "100%", borderCollapse: "collapse", marginBottom: "30px" },
  label: {
    fontWeight: "bold",
    padding: "10px",
    width: "40%",
    backgroundColor: "#f8f9fa",
    border: "1px solid #ddd",
  },
  value: { padding: "10px", border: "1px solid #ddd" },
  subtitle: { color: "#333", marginBottom: "10px" },
  list: { paddingLeft: "20px", marginBottom: "40px" },
  button: {
    backgroundColor: "#0d6efd",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    display: "block",
    margin: "30px auto",
  },  };

export default Architecture;
