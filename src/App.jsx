import {
  FaGithub,
  FaLinkedin,
  FaPhone,
  FaTelegramPlane, 
  FaEnvelope,
} from "react-icons/fa";

import "./App.css";

function App() {
  return (
    <>
      <header className="header">
        <nav className="navbar">
          <h1 className="logo">Daniel Alemayehu</h1>

          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>

        {/* HERO SECTION */}
        <section id="home" className="hero">
          <aside className="hero-image">
            <img
              src="/daniel.jpg"
              alt="Daniel Alemayehu"
            />
          </aside>

          <article className="hero-content">
            <h2>Hello, I'm</h2>
            <h1>Daniel Alemayehu</h1>

            <h3>Software Engineer | Full Stack Developer</h3>

            <p>
              Passionate Software Engineer from Debre Markos University with
              experience in Full Stack Web Development, Mobile Application
              Development, Database Design, and Networking.
            </p>

            <div className="buttons">
              <a href="/Daniel_Alemayehu_CV.pdf"
                   download
                   className="btn primary">
                    Download CV
              </a>

              <a href="#contact" className="btn secondary">
                Contact Me
              </a>
            </div>
          </article>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <h2 className="title">About Me</h2>

          <div className="card">
            <p>
              I am Daniel Alemayehu, a Software Engineer graduated from
              Debre Markos University. My journey in technology has been driven
              by curiosity, innovation, and the desire to build solutions that
              solve real-world problems.
            </p>

            <p>
              During my internship at Omishtu Joy, I gained hands-on experience
              in full-stack development and software engineering practices.
            </p>

            <p>
              My interests include Web Development, Mobile Application
              Development, Artificial Intelligence, Cloud Computing, Database
              Systems, and Networking.
            </p>

            <p>
              My career goal is to become a highly skilled software architect
              building scalable applications that positively impact businesses
              and communities worldwide.
            </p>

            <div className="education">
              <h3>Education</h3>
              <p>
                Bachelor of Science in Software Engineering
                <br />
                Debre Markos University
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <h2 className="title">Technical Skills</h2>

          <div className="skills-grid">

            <div className="skill-card">
              <h3>Frontend</h3>
              <p>HTML5</p>
              <p>CSS3</p>
              <p>JavaScript</p>
              <p>React.js</p>
            </div>

            <div className="skill-card">
              <h3>Backend</h3>
              <p>Python</p>
              <p>Java</p>
              <p>PHP</p>
            </div>

            <div className="skill-card">
              <h3>Databases</h3>
              <p>MySQL</p>
              <p>MongoDB</p>
            </div>

            <div className="skill-card">
              <h3>Mobile Development</h3>
              <p>React Native</p>
              <p>Flutter</p>
            </div>

            <div className="skill-card">
              <h3>Networking</h3>
              <p>Computer Networking</p>
              <p>Network Administration</p>
            </div>

            <div className="skill-card">
              <h3>Tools</h3>
              <p>Git & GitHub</p>
              <p>VS Code</p>
              <p>Pycharm</p>
              
            </div>

          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <h2 className="title">Projects</h2>

          <div className="project-grid">

            <article className="project-card">
              <h3>E-Commerce Platform</h3>
              <p>
                Built using React, PHP, MySQL.
                Includes authentication, payment processing,
                product management, and dashboard.
              </p>
            </article>

            <article className="project-card">
              <h3>Mobile Attendance System</h3>
              <p>
                Developed using React Native and MongoDB
                for real-time attendance tracking.
              </p>
            </article>

            <article className="project-card">
              <h3>University Management System</h3>
              <p>
                Full-stack application for handling students,
                instructors, course registration and grading.
              </p>
            </article>

          </div>
        </section>

        {/* CONTACT */}
       <section id="contact" className="section">
  <h2 className="title">Contact Me</h2>

  <div className="contact-card">

    <a
      href="tel:+251912345678"
      className="contact-link"
    >
      <FaPhone />
      <span>+251 960 882 462</span>
    </a>

    <a
      href="mailto:danielalemayehu986@gmail.com"
      className="contact-link"
    >
      <FaEnvelope />
      <span>danielalemayehu986@gmail.com</span>
    </a>

    <a
      href="https://github.com/chombelm10"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-link"
    >
      <FaGithub />
      <span>GitHub</span>
    </a>

    <a
      href="https://www.linkedin.com/in/chombelm10"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-link"
    >
      <FaLinkedin />
      <span>LinkedIn</span>
    </a>
    <a
  href="https://t.me/cho_10"
  target="_blank"
  rel="noopener noreferrer"
  className="contact-link"
>
  <FaTelegramPlane />
  <span>Telegram</span>
</a>

  </div>
</section>
      </main>

      <footer className="footer">
        <p><marquee behavior="" direction="rtl">
          © 2026 Daniel Alemayehu | Software Engineer
          </marquee>
        </p>
      </footer>
    </>
  );
}

export default App;