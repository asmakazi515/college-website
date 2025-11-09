import React from "react";

function Electronics() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Electronics & Telecommunication Department</h1>

      <table style={styles.table}>
        <tbody>
          <tr>
            <td style={styles.label}>Program offered</td>
            <td style={styles.value}>B.Tech in Electronics & Telecommunication</td>
          </tr>
          <tr>
            <td style={styles.label}>Year of Establishment</td>
            <td style={styles.value}>1995</td>
          </tr>
          <tr>
            <td style={styles.label}>Duration</td>
            <td style={styles.value}>4 years</td>
          </tr>
        </tbody>
      </table>

      <h2 style={styles.subtitle}>Key Highlights of Department</h2>
      <ul style={styles.list}>
        <li>Focus on Communication Systems, Embedded Systems, and VLSI Design.</li>
        <li>Advanced labs with IoT and microcontroller hardware kits.</li>
        <li>Workshops on PCB design, robotics, and wireless communication.</li>
        <li>Industry partnerships with telecom and electronics firms.</li>
        <li>Encourages student projects in IoT, automation, and signal processing.</li>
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
  }, };

export default Electronics;
