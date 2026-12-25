
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <p className="hero-greeting">HELLO, I'M</p>

        <h1>Ramya Sree Gattina</h1>

        <h2>Aspiring AI/ML Engineer</h2>

        <p className="hero-description">
          Building intelligent solutions through technology.
          Passionate about Artificial Intelligence, Machine Learning
          and creating meaningful projects.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a
            href="/resume.pdf"
            className="secondary-btn"
            download="Ramya_Sree_Gattina_Resume.pdf"
          >
            Download Resume
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src="/profile.jpeg" alt="Ramya Sree Gattina" />
      </div>

    </section>
  );
}

export default Hero;
