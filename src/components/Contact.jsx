
function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <p className="section-label">LET'S CONNECT</p>

        <h2>Get In Touch</h2>

        <p className="contact-description">
          I'm always open to connecting with people, exploring
          opportunities and discussing ideas in AI, Machine Learning
          and technology.
        </p>

        <div className="contact-links">

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=gattinaramyasree976@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <h3>Email</h3>
            <p>gattinaramyasree976@gmail.com</p>
          </a>

          <a
            href="https://www.linkedin.com/in/ramya-sree-gattina-a690833b0/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <h3>LinkedIn</h3>
            <p>Connect with me professionally</p>
          </a>

          <a
            href="https://github.com/Ramyasree-gattina"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <h3>GitHub</h3>
            <p>Explore my projects and repositories</p>
          </a>

        </div>

        <p className="contact-footer">
          © 2026 Ramya Sree Gattina. All rights reserved.
        </p>

      </div>
    </section>
  );
}

export default Contact;
