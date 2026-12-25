function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        <p className="section-label">WHAT I WORK WITH</p>
        <h2>Technical Skills</h2>
        <p className="skills-description">
          Technologies and tools I'm learning and working with
          to build practical solutions.
        </p>

        <div className="skills-grid">

          <div className="skill-card">
            <h3>Programming Languages</h3>
            <div className="skill-tags">
              <span>Java</span>
              <span>Python</span>
              <span>JavaScript</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Web Technologies</h3>
            <div className="skill-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>React</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>AI & Machine Learning</h3>
            <div className="skill-tags">
              <span>Machine Learning</span>
              <span>Scikit-learn</span>
              <span>NumPy</span>
              <span>Pandas</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Tools & Platforms</h3>
            <div className="skill-tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>MLflow</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Skills;