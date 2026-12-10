
import { useState } from "react";
import "./styles.css";

function App() {
  const [lightMode, setLightMode] = useState(false);

  const skills = [
    "Python",
    "React.js",
    "Node.js",
    "MySQL",
    "Machine Learning",
    "Bug Reporting",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "JavaScript",
    "Pandas",
    "NumPy",
    "Microsoft Excel",
    "Artificial Intelligence",
    "Django",
  ];

  const projects = [
    {
      number: "01",
      title: "React Image Search",
      image: "/projects/react-image.avif",
      technologies: ["React.js", "JavaScript", "CSS", "Unsplash API"],
      description:
        "A responsive image search application built with React and the Unsplash API, featuring search functionality, loading states, and error handling.",
      link: "https://inspiring-swan-3b0f59.netlify.app/",
    },
    {
      number: "02",
      title: "E-Commerce Website",
      image: "/projects/e-commerce.avif",
      technologies: ["HTML", "CSS", "JavaScript"],
      description:
        "A responsive e-commerce interface designed to present products clearly and provide a simple, user-friendly browsing experience.",
      link: "https://github.com/monika2174",
    },
    {
      number: "03",
      title: "Campus Ride",
      image: "/projects/campus-ride.avif",
      technologies: ["React.js", "Node.js", "WebSockets"],
      description:
        "A campus transportation platform designed to connect passengers and drivers through a web-based system.",
      link: "https://github.com/monika2174",
    },
  ];

  const internships = [
    {
      number: "01",
      company: "Bist Technologies",
      description:
        "Practical exposure to professional development and real-world technology practices.",
      file: "/certificates/Y22AIT414.pdf",
    },
    {
      number: "02",
      company: "SkillDzire",
      description:
        "An opportunity to develop technical skills and gain exposure to industry-oriented work.",
      file: "/certificates/Borra_Monika_certificate.pdf",
    },
  ];

  const certificates = [
    {
      number: "01",
      title: "Augmented Reality & Virtual Reality Workshop",
      organization: "Bapatla Engineering College",
      file: "/certificates/WORKSHOP.jpeg",
    },
    {
      number: "02",
      title: "Artificial Intelligence Fundamentals",
      organization: "Artificial Intelligence Fundamentals",
      file: "/certificates/ArtificialIntelligenceFundamentals_Badge20241024-7-lejuim.pdf",
    },
  ];

  return (
    <div className={`portfolio ${lightMode ? "light-mode" : ""}`}>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" aria-label="Home">
          M<span>.</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#internships">Internships</a>
          <a href="#certifications">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="theme-toggle"
          type="button"
          onClick={() => setLightMode((previous) => !previous)}
        >
          {lightMode ? "☾ Dark Mode" : "☀ Light Mode"}
        </button>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              HELLO, I'M MONIKA
            </div>

            <h1>
              Hi, I'm <span className="gradient-text">Monika Borra</span>
            </h1>

            <h2>Web Developer &amp; Technology Enthusiast</h2>

            <p className="hero-description">
              I build responsive web applications and enjoy turning ideas
              into simple, useful digital experiences. I am passionate about
              learning modern technologies, solving problems, and continuously
              improving my development skills.
            </p>

            <div className="hero-buttons">
              <a className="button button-primary" href="#projects">
                View My Projects ↗
              </a>

              <a className="button button-secondary" href="#contact">
                Contact Me
              </a>

              {/* UPDATED RESUME LINK */}
              <a
                className="button button-secondary"
                href="https://drive.google.com/uc?export=download&id=1-X5sYp803-vl7l-dEX2b9yIEbiYrzPQy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Resume ↓
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/monika2174"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/monikaborra/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* SIMPLE PROFILE CARD */}
          <div className="hero-visual">
            <div className="profile-card simple-profile-card">
              <div className="profile-photo-wrapper">
                <img
                  src="/monika%20photo%20imp.jpeg"
                  alt="Monika Borra"
                  className="profile-image"
                />
              </div>

              <h3>Information Technology</h3>

              <p className="profile-role">
                Bapatla Engineering College
              </p>

              <div className="simple-profile-stats">
                <div className="simple-stat">
                  <strong>7.28</strong>
                  <span>CGPA</span>
                </div>

                <div className="simple-stat">
                  <strong>3+</strong>
                  <span>Projects</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats-strip">
          <div>
            <strong>3+</strong>
            <span>Projects</span>
          </div>

          <div>
            <strong>{skills.length}</strong>
            <span>Technical Skills</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Internships</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Certificates</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>

            <h2>
              About <span className="gradient-text">Me</span>
            </h2>

            <p>A little about my interests and what I enjoy building.</p>
          </div>

          <div className="about-card">
            <div className="about-symbol">{"< />"}</div>

            <div>
              <h3>Curious Mind. Creative Builder.</h3>

              <p>
                I'm Monika Borra, a technology enthusiast interested in web
                development and software engineering. I enjoy building
                projects, exploring new technologies, and strengthening my
                coding skills through hands-on practice. I look forward to
                contributing to meaningful projects while growing as a
                developer.
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>

            <h2>
              Skills &amp; <span className="gradient-text">Technologies</span>
            </h2>

            <p>
              Technologies and tools I have learned and practiced through
              projects and hands-on experience.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* THREE FEATURED PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>

            <h2>
              Featured <span className="gradient-text">Projects</span>
            </h2>

            <p>
              A selection of projects that demonstrate my development
              skills and practical learning.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-image-wrapper">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="project-image"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                <div className="project-card-content">
                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className="project-button"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* INTERNSHIPS */}
        <section className="section" id="internships">
          <div className="section-heading">
            <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>

            <h2>
              My <span className="gradient-text">Internships</span>
            </h2>

            <p>
              Internship experiences that helped me develop practical
              skills and gain exposure to professional work environments.
            </p>
          </div>

          <div className="internships-grid">
            {internships.map((internship) => (
              <article className="internship-card" key={internship.company}>
                <div className="internship-number">
                  {internship.number}
                </div>

                <div className="internship-content">
                  <h3>{internship.company}</h3>

                  <p>{internship.description}</p>

                  <a
                    href={internship.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View Internship Certificate ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATES */}
        <section className="section" id="certifications">
          <div className="section-heading">
            <p className="eyebrow">ACHIEVEMENTS</p>

            <h2>
              My <span className="gradient-text">Certificates</span>
            </h2>

            <p>
              Workshops and technical certifications that support my
              continuous learning.
            </p>
          </div>

          <div className="internships-grid">
            {certificates.map((certificate) => (
              <article className="internship-card" key={certificate.file}>
                <div className="internship-number">
                  {certificate.number}
                </div>

                <div className="internship-content">
                  <h3>{certificate.title}</h3>

                  <p>{certificate.organization}</p>

                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View Certificate ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="contact-card">
            <h2>
              Let's Work <span className="gradient-text">Together</span>
            </h2>

            <p>
              I'm open to opportunities where I can learn, collaborate,
              and contribute to real-world projects. Feel free to get in touch.
            </p>

            <div className="contact-buttons">
              <a
                href="mailto:monikaborra2174@gmail.com"
                className="button button-primary"
              >
                Email Me ↗
              </a>

              <a
                href="https://www.linkedin.com/in/monikaborra/"
                className="button button-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Monika Borra. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
