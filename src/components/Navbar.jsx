
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">RS</div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#certifications">Certifications</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#achievements">Achievements</a></li>
      </ul>

      <a href="#contact" className="nav-button">
        Let's Connect
      </a>
    </nav>
  );
}

export default Navbar;
