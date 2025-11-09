import React from "react";

function About() {
  return (
    <div style={styles.container}>
      <h1>About D. Y. Patil College of Engineering & Technology</h1>

      <p style={styles.text}>
        D. Y. Patil College of Engineering & Technology, Kasaba Bawada, Kolhapur is a self-financing
        Autonomous Institute established in the year 1984 under the visionary leadership of Padmashree
        Dr. D. Y. Patil, Former Governor of Tripura, Bihar and West Bengal. UGC, New Delhi and Shivaji
        University, Kolhapur has conferred Autonomous status to the Institute in 2020. The Institution
        is approved by All India Council for Technical Education (AICTE), New Delhi, Government of
        Maharashtra and affiliated to Shivaji University, Kolhapur. The Institute is accredited by
        National Assessment and Accreditation Council (NAAC), Bangalore with ‘A’ grade (CGPA- 3.08).
        The Institute is offering quality technical education for the past 41 years.
      </p>

      <p style={styles.text}>
        The Institute offers eight UG programmes and two PG programmes. Two departments of this
        Institution are recognized as research centres by Shivaji University, Kolhapur for promoting
        research culture in the Institute. Architecture department of the Institute is ranked amongst
        the top 13 Architecture Colleges in India by Outlook India and ranked 21st by India Today in
        2021. Three UG programmes viz., B. Tech (Computer Science and Engineering), B. Tech.
        (Electronics & Telecommunication Engineering) and B. Tech. (Mechanical Engineering) are
        re-accredited by National Board of Accreditation (NBA), New Delhi for a period of three years
        from 2022 to 2025.
      </p>

      <h2>Salient Features</h2>
      <ul style={styles.features}>
        <li>✅ State of the art infrastructure</li>
        <li>✅ WI-FI enabled campus</li>
        <li>✅ Laboratories equipped with latest technologies</li>
        <li>✅ 24 hours Internet connectivity</li>
        <li>✅ Industry-backed NEP 2020 Curriculum</li>
        <li>✅ MoUs with reputed Industries and Academic Institutes</li>
        <li>✅ Excellent Placement Record</li>
        <li>✅ 10000+ Worldwide Alumni network</li>
        <li>✅ Annual Student Festivals and a vibrant Campus Life</li>
        <li>✅ Bus facility available</li>
        <li>✅ All Govt. Scholarships available to students</li>
        <li>✅ Professional Chapters and Clubs</li>
        <li>✅ Finishing School Trainings</li>
        <li>✅ Social Internships</li>
        <li>✅ Dedicated Professional Internship track of 6 months</li>
        <li>✅ Industry visits and industry expert interaction</li>
        <li>✅ Capstone projects</li>
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    maxWidth: "900px",
    margin: "0 auto",
    lineHeight: "1.8",
    fontFamily: "Arial, sans-serif",
  },
  text: {
    color: "#444",
    marginBottom: "20px",
    fontSize: "16px",
  },
  features: {
    listStyle: "none",
    paddingLeft: "0",
    fontSize: "16px",
    color: "#333",
  },
};

export default About;
