import React from "react";
import "./ClubsSection.css";

function ClubsSection() {
  const clubs = [
    {
      name: "Microsoft Learn Student Ambassadors (MLSA)",
      logo: "/images/mlsa.jpeg",
      description:
        "MLSA empowers students to develop technical skills, grow as leaders, and build impactful projects using Microsoft technologies.",
      link: "https://studentambassadors.microsoft.com/",
    },
    {
      name: "Google Developer Student Club (GDSC)",
      logo: "/images/gdsc.png",
      description:
        "GDSC helps students connect, learn, and grow by exploring Google technologies, collaborating on projects, and hosting coding events.",
      link: "https://developers.google.com/community/gdsc",
    },
    // You can add more clubs here...
  ];

  return (
    <section className="clubs-section">
      <h2>🎯 Student Clubs</h2>
      <p>Join vibrant tech communities and enhance your learning journey!</p>

      <div className="clubs-container">
        {clubs.map((club, index) => (
          <div className="club-card" key={index}>
            <img src={club.logo} alt={club.name} className="club-logo" />
            <h3>{club.name}</h3>
            <p>{club.description}</p>
            <a href={club.link} target="_blank" rel="noopener noreferrer">
              Learn More →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ClubsSection;
