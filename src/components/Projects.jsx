function Projects() {
  const projects = [
    {
      number: "01",
      title: "Mountain Navigation System",
      subtitle: "Team Project · Team Lead & Developer",
      description:
        "Developed a terrain-aware navigation system using NASA SRTM elevation data. Implemented slope-based risk classification, terrain cost mapping, five candidate routes using A*, and Gradient Descent-based route refinement. Built an interactive application with 2D and 3D terrain visualizations.",
      technologies: ["Python", "A*", "NumPy", "Rasterio", "Streamlit", "Plotly"]
    },
    {
      number: "02",
      title: "Walmart Weekly Sales Prediction",
      subtitle: "Individual Project",
      description:
        "Built an end-to-end machine learning regression pipeline to predict Walmart weekly sales using historical store and economic data. Implemented Random Forest modelling, model evaluation and MLflow experiment tracking.",
      technologies: ["Python", "Random Forest", "Scikit-learn", "Pandas", "MLflow"],
      github: "https://github.com/Ramyasree-gattina/Walmart-ML-Project"
    },
    {
      number: "03",
      title: "Customer Churn Prediction",
      subtitle: "Individual Project",
      description:
        "Developed a machine learning project to predict customer churn using an end-to-end modelling pipeline.",
      technologies: ["Python", "Machine Learning", "Scikit-learn"],
      github: "https://github.com/Ramyasree-gattina/churn-ml-project"
    },
    {
      number: "04",
      title: "Hand Gesture-Based PPT Controller",
      subtitle: "Team Project · Team Lead & Developer",
      description:
        "Developed a webcam-based presentation controller that recognizes hand gestures to navigate PowerPoint slides. Implemented single-hand detection, gesture stabilization and keyboard automation for hands-free presentation control.",
      technologies: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"]
    }
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <p className="section-label">WHAT I'VE BUILT</p>
        <h2>Featured Projects</h2>

        <p className="projects-description">
          A selection of my machine learning, AI and software development projects.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>
              <p className="project-number">{project.number}</p>
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>

              <div className="project-tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {project.github && (
                <a
                  href={project.github}
                  className="project-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;