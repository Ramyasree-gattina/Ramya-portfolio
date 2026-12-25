
function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-container">

        <p className="section-label">BEYOND THE CLASSROOM</p>
        <h2>Hackathons & Experience</h2>

        <p className="experience-description">
          Learning, building and collaborating through hands-on experiences.
        </p>

        <div className="experience-grid">

          {/* AI Agentathon */}
          <div className="experience-card">
            <p className="experience-number">01</p>

            <h3>AI Agentathon</h3>

            <p className="experience-subtitle">
              8-Hour Hackathon · VFSTR
            </p>

            <p className="experience-details">
              Participated in an AI-focused hackathon, exploring AI tools
              such as ChatGPT, Claude and Gemini, along with n8n.
              Contributed to the frontend development of the project.
            </p>

            <div className="experience-tags">
              <span>n8n</span>
              <span>ChatGPT</span>
              <span>Claude</span>
              <span>Gemini</span>
              <span>Frontend Development</span>
            </div>

            <a
              href="/certificates/ai-agentathon.jpeg"
              className="experience-certificate"
              target="_blank"
              rel="noreferrer"
            >
              View Certificate ↗
            </a>
          </div>

          {/* LudosForge */}
          <div className="experience-card">
            <p className="experience-number">02</p>

            <h3>LudosForge</h3>

            <p className="experience-subtitle">
              48-Hour Game Design Hackathon · VFSTR
            </p>

            <p className="experience-details">
              Participated in a 48-hour game design hackathon,
              collaborating with a team to design and develop
              a game within the given timeframe.
            </p>

            <div className="experience-tags">
              <span>Game Design</span>
              <span>Team Collaboration</span>
              <span>Problem Solving</span>
            </div>

            <a
              href="/certificates/ludosforge.jpeg"
              className="experience-certificate"
              target="_blank"
              rel="noreferrer"
            >
              View Certificate ↗
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Experience;
