
function Achievements() {
  const pastRoles = [
    {
      title: "Bala Mahotsav",
      role: "Ambience Lead",
      year: "2025",
      certificate: "bala-mahotsav-2025.jpeg"
    },
    {
      title: "Mahotsav",
      role: "Dance Coordinator",
      year: "2025",
      certificate: "mahotsav-dance-2025.jpeg"
    },
    {
      title: "SAC – T-Crew",
      role: "Volunteer & Coordinator",
      year: "2024–25",
      certificate: "tcrew-2024-25.jpeg"
    },
    {
      title: "SAC – T-Crew",
      role: "Volunteer & Coordinator",
      year: "2025–26",
      certificate: "tcrew-2025-26.jpeg"
    }
  ];

  const currentRoles = [
    {
      title: "SAC – Gender Champions",
      role: "Team Lead",
      year: "2026–27"
    },
    {
      title: "Mahotsav – National-Level Youth Fest",
      role: "Guest Lectures & Workshops Lead",
      year: "2027"
    }
  ];

  const awards = [
    {
      category: "DANCE & CULTURAL",
      title: "Classical Dance",
      event: "RVR & JC",
      position: "1st Place"
    },
    {
      category: "DANCE & CULTURAL",
      title: "Group Classical Dance",
      event: "Department Fest",
      position: "1st Place"
    },
    {
      category: "DANCE & CULTURAL",
      title: "Cultural Performance",
      event: "College Orientation",
      position: "3rd Place"
    },
    {
      category: "SPORTS",
      title: "Basketball",
      event: "Sports Achievement",
      position: "2nd Place"
    },
    {
      category: "SPORTS",
      title: "Cricket",
      event: "Sports Achievement",
      position: "2nd Place"
    }
  ];

  return (
    <section className="achievements" id="achievements">
      <div className="achievements-container">

        <p className="section-label">LEADERSHIP & CONTRIBUTIONS</p>
        <h2>Leadership Experience</h2>

        <p className="achievements-description">
          Taking responsibility, coordinating teams and contributing
          to college events and initiatives.
        </p>

        <h3 className="achievement-subheading">Past Responsibilities</h3>

        <div className="achievements-grid">
          {pastRoles.map((item, index) => (
            <div className="achievement-card" key={index}>
              <p className="achievement-year">{item.year}</p>
              <h3>{item.title}</h3>
              <p className="achievement-role">{item.role}</p>

              <a
                href={`/certificates/${item.certificate}`}
                className="achievement-link"
                target="_blank"
                rel="noreferrer"
              >
                View Certificate ↗
              </a>
            </div>
          ))}
        </div>

        <h3 className="achievement-subheading current-heading">
          Current Responsibilities
        </h3>

        <div className="achievements-grid">
          {currentRoles.map((item, index) => (
            <div className="achievement-card" key={index}>
              <p className="achievement-year">{item.year}</p>
              <h3>{item.title}</h3>
              <p className="achievement-role">{item.role}</p>
            </div>
          ))}
        </div>

        <div className="awards-section">
          <p className="section-label">MILESTONES & RECOGNITION</p>
          <h2>Awards & Achievements</h2>

          <div className="awards-grid">
            {awards.map((award, index) => (
              <div className="award-card" key={index}>
                <p className="award-category">{award.category}</p>
                <h3>{award.title}</h3>
                <p className="award-event">{award.event}</p>
                <span className="award-position">
                  {award.position}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Achievements;
