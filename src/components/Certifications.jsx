
function Certifications() {
  const certifications = [
    {
      title: "E-Business",
      issuer: "NPTEL",
      detail: "Successfully Completed",
      file: "nptel-ebusiness.pdf"
    },
    {
      title: "Organizational Behaviour",
      issuer: "NPTEL",
      detail: "Successfully Completed",
      file: "nptel-organizational-behaviour.pdf"
    },
    {
      title: "Introduction to Large Language Models (LLMs)",
      issuer: "NPTEL",
      detail: "Successfully Completed",
      file: "nptel-llm.pdf"
    },
    {
      title: "Building LLM-Based Applications",
      issuer: "AIML Department, VFSTR",
      detail: "Workshop · 23–24 December 2026",
      file: "llm-workshop.pdf"
    },
    {
      title: "HTML",
      issuer: "Simplilearn",
      detail: "November 2026",
      file: "html.pdf"
    },
    {
      title: "JavaScript Beginners",
      issuer: "Simplilearn",
      detail: "November 2026",
      file: "javascript.pdf"
    },
    {
      title: "Node.js Getting Started",
      issuer: "Simplilearn",
      detail: "November 2026",
      file: "nodejs.pdf"
    },
    {
      title: "Building Interactive Web Applications Using React JS",
      issuer: "Simplilearn",
      detail: "February 2026",
      file: "react-interactive-web-apps.png"
    },
    {
      title: "Cambridge Certificate",
      issuer: "Cambridge",
      detail: "May 2025",
      file: "cambridge.jpeg"
    },
    {
      title: "Diagnostic Programme",
      issuer: "VFSTR",
      detail: "April 2025",
      file: "vfstr-diagnostic.jpeg"
    }
  ];

  return (
    <section className="certifications" id="certifications">
      <div className="certifications-container">

        <p className="section-label">MY LEARNING JOURNEY</p>
        <h2>Certifications & Workshops</h2>

        <p className="certifications-description">
          Courses and workshops that helped me strengthen my technical
          knowledge and explore new technologies.
        </p>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <div className="certification-card" key={index}>

              <p className="certification-issuer">{cert.issuer}</p>

              <h3>{cert.title}</h3>

              <p className="certification-detail">{cert.detail}</p>

              <a
                href={`/certificates/${cert.file}`}
                className="certificate-link"
                target="_blank"
                rel="noreferrer"
              >
                View Certificate ↗
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certifications;
