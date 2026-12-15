
import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    {
      title: "Frontend Development",
      icon: "bi-window",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap"],
    },
    {
      title: "Backend Development",
      icon: "bi-code-slash",
      skills: ["C#", "ASP.NET Core", "ASP.NET MVC", "ASP.NET Web Forms", ".NET"],
    },
    {
      title: "Database",
      icon: "bi-database",
      skills: ["SQL Server", "Entity Framework", "SQL Queries", "Stored Procedures"],
    },
    {
      title: "IT Support",
      icon: "bi-headset",
      skills: [
        "Windows",
        "Hardware Troubleshooting",
        "ERP Support",
        "TCP/IP",
        "DNS & DHCP",
      ],
    },
  ];

  const projects = [
    {
      title: "TastyBook",
      category: ".NET + React",
      description:
        "A recipe management application featuring recipe browsing, user functionality, and an administrative interface.",
      technologies: ["React", "ASP.NET Core Web API", "SQL Server", "JWT"],
      github:
        "https://github.com/SandeepNandakumar/Recpie-Management-System",
      icon: "bi-journal-richtext",
    },
    {
      title: "Medical Store Management",
      category: "ASP.NET Core MVC",
      description:
        "A web application for managing medical store information and records using an MVC architecture.",
      technologies: ["C#", "ASP.NET Core MVC", "Entity Framework", "SQL Server"],
      github: "https://github.com/SandeepNandakumar/MedicalStore",
      icon: "bi-capsule",
    },
    {
      title: "Bus Booking System",
      category: "Full-Stack Development",
      description:
        "A bus booking application designed to help users search for buses and manage booking information.",
      technologies: ["React", "C#", ".NET", "SQL Server"],
      github:
        "https://github.com/SandeepNandakumar/FullStack-BusBooking-System",
      icon: "bi-bus-front",
    },
  ];

  const closeMenu = () => setMenuOpen(false);

  const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["CV Downloads", "#cv"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

  return (
    <>
      {/* ================= NAVIGATION ================= */}

      <nav className="navbar navbar-expand-lg navbar-dark fixed-top portfolio-navbar">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home" onClick={closeMenu}>
            Sandeep<span className="text-orange">.</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
            <ul className="navbar-nav ms-auto align-items-lg-center">
              {navigation.map(([label, href]) => (
                <li className="nav-item" key={label}>
                  <a className="nav-link" href={href} onClick={closeMenu}>
                    {label}
                  </a>
                </li>
              ))}

              <li className="nav-item ms-lg-3">
                <a
                  className="btn btn-orange btn-sm px-4"
                  href="#contact"
                  onClick={closeMenu}
                >
                  Let's Talk
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}

      <header className="hero-section" id="home">
        <div className="container">
          <div className="row align-items-center gy-5">
            {/* Hero Introduction */}

            <div className="col-lg-7">
              <div className="hero-content">
                <div className="availability-badge">
                  <span className="availability-dot"></span>
                  Available for opportunities in the UAE
                </div>

                <p className="hero-greeting">HELLO, I'M</p>

                <h1 className="hero-title">
                  Sandeep
                  <br />
                  <span>N S</span>
                </h1>

                <h2 className="hero-role">
                  .NET Developer
                  <span className="role-divider">|</span>
                  IT Support
                </h2>

                <p className="hero-description">
                  MCA graduate passionate about building web applications
                  and solving technical problems. I work with C#, .NET,
                  React, and SQL Server, with experience supporting
                  ERP-based applications.
                </p>

                <div className="hero-buttons">
                  <a href="#projects" className="btn btn-orange">
                    Explore My Projects
                    <i className="bi bi-arrow-right ms-2"></i>
                  </a>

                  <a href="#contact" className="btn btn-outline-light-custom">
                    Get In Touch
                  </a>
                </div>

                <div className="hero-socials">
                  <a
                    href="https://github.com/SandeepNandakumar"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="bi bi-github"></i>
                    <span>GitHub</span>
                  </a>

                  <span className="social-divider"></span>

                  <a
                    href="https://linkedin.com/in/sandeep-n-s-fullstackdeveloper/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="bi bi-linkedin"></i>
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Developer + Technical Support Dashboard */}

            <div className="col-lg-5 d-flex justify-content-center align-items-center">
              <div className="code-editor-card">
                {/* Editor Header */}

                <div className="editor-topbar">
                  <div className="editor-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <span className="editor-filename">Developer.cs</span>

                  <span className="editor-language">C#</span>
                </div>

                {/* C# Code Editor */}

                <div className="editor-body">
                  <div className="code-row">
                    <span className="line-number">1</span>
                    <span>
                      <span className="syntax-purple">public class</span>{" "}
                      <span className="syntax-blue">Developer</span>
                    </span>
                  </div>

                  <div className="code-row">
                    <span className="line-number">2</span>
                    <span>{"{"}</span>
                  </div>

                  <div className="code-row">
                    <span className="line-number">3</span>
                    <span className="code-indent">
                      <span className="syntax-purple">public string</span>{" "}
                      Name ={" "}
                      <span className="syntax-green">
                        "Sandeep"
                      </span>
                      ;
                    </span>
                  </div>

                  <div className="code-row">
                    <span className="line-number">4</span>
                    <span className="code-indent">
                      <span className="syntax-purple">public string</span>{" "}
                      Role ={" "}
                      <span className="syntax-green">
                        ".NET Developer"
                      </span>
                      ;
                    </span>
                  </div>

                  <div className="code-row">
                    <span className="line-number">5</span>
                    <span className="code-indent">
                      <span className="syntax-purple">public string</span>{" "}
                      Database ={" "}
                      <span className="syntax-green">
                        "SQL Server"
                      </span>
                      ;
                    </span>
                  </div>

                  <div className="code-row">
                    <span className="line-number">6</span>
                    <span className="code-indent">
                      <span className="syntax-purple">public string</span>{" "}
                      Support ={" "}
                      <span className="syntax-green">
                        "ERP & IT"
                      </span>
                      ;
                    </span>
                  </div>

                  <div className="code-row">
                    <span className="line-number">7</span>
                    <span>{"}"}</span>
                  </div>
                </div>

                {/* Development Technology Tags */}

                <div className="editor-bottom">
                  <span className="tech-tag">.NET</span>
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">C#</span>
                  <span className="tech-tag">SQL Server</span>
                </div>

                {/* Technical Support Panel */}

                <div className="support-panel">
                  <div className="support-panel-header">
                    <i className="bi bi-pc-display-horizontal"></i>
                    <span>TECHNICAL SUPPORT</span>
                  </div>

                  <div className="support-item">
                    <div className="support-item-icon">
                      <i className="bi bi-headset"></i>
                    </div>

                    <div className="support-item-content">
                      <h4>IT Troubleshooting</h4>
                      <p>Hardware · Software · Windows</p>
                    </div>

                    <span className="support-indicator"></span>
                  </div>

                  <div className="support-item">
                    <div className="support-item-icon">
                      <i className="bi bi-database-check"></i>
                    </div>

                    <div className="support-item-content">
                      <h4>ERP & Application Support</h4>
                      <p>Application issues · SQL Server</p>
                    </div>

                    <span className="support-indicator"></span>
                  </div>

                  <div className="support-item">
                    <div className="support-item-icon">
                      <i className="bi bi-router"></i>
                    </div>

                    <div className="support-item-content">
                      <h4>Networking Fundamentals</h4>
                      <p>TCP/IP · DNS · DHCP</p>
                    </div>

                    <span className="support-indicator"></span>
                  </div>
                </div>

                {/* Dashboard Status Bar */}

                <div className="editor-status">
                  <span>
                    <i className="bi bi-check-circle-fill"></i>
                    Ready to build & troubleshoot
                  </span>

                  <span>IT + DEV</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ================= ABOUT SECTION ================= */}

      <section className="section-padding about-section" id="about">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">GET TO KNOW ME</p>

            <h2>
              About <span>Me</span>
            </h2>

            <div className="heading-line"></div>
          </div>

          <div className="row align-items-center gy-4">
            <div className="col-lg-7">
              <h3 className="about-subtitle">
                Developer focused on practical solutions.
              </h3>

              <p className="section-description">
                I'm an MCA graduate with experience in .NET development
                and ERP application support. I enjoy developing useful
                web applications, working with databases, troubleshooting
                issues, and learning new technologies.
              </p>

              <p className="section-description">
                My experience includes working with C#, ASP.NET, SQL Server,
                and web application features. I'm looking for opportunities
                where I can contribute to a team, strengthen my technical
                skills, and help deliver reliable software solutions.
              </p>

              <a
                href="https://github.com/SandeepNandakumar"
                target="_blank"
                rel="noreferrer"
                className="text-orange-link"
              >
                Explore my GitHub
                <i className="bi bi-arrow-up-right ms-2"></i>
              </a>
            </div>

            <div className="col-lg-5">
              <div className="about-info-card">
                <div className="info-row">
                  <i className="bi bi-person"></i>
                  <div>
                    <span className="info-label">Name</span>
                    <p>Sandeep N S</p>
                  </div>
                </div>

                <div className="info-row">
                  <i className="bi bi-briefcase"></i>
                  <div>
                    <span className="info-label">Focus</span>
                    <p>.NET Development & IT Support</p>
                  </div>
                </div>

                <div className="info-row">
                  <i className="bi bi-geo-alt"></i>
                  <div>
                    <span className="info-label">Location</span>
                    <p>United Arab Emirates</p>
                  </div>
                </div>

                <div className="info-row">
                  <i className="bi bi-mortarboard"></i>
                  <div>
                    <span className="info-label">Education</span>
                    <p>Master of Computer Applications</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SKILLS SECTION ================= */}

      <section className="section-padding skills-section" id="skills">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">WHAT I WORK WITH</p>

            <h2>
              Technical <span>Skills</span>
            </h2>

            <div className="heading-line"></div>

            <p className="section-description heading-description">
              Technologies and tools I use to build and support applications.
            </p>
          </div>

          <div className="row g-4">
            {skills.map((group) => (
              <div className="col-md-6 col-lg-3" key={group.title}>
                <div className="skill-card h-100">
                  <div className="skill-icon">
                    <i className={`bi ${group.icon}`}></i>
                  </div>

                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS SECTION ================= */}

      <section className="section-padding projects-section" id="projects">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">MY RECENT WORK</p>

            <h2>
              Featured <span>Projects</span>
            </h2>

            <div className="heading-line"></div>

            <p className="section-description heading-description">
              A selection of projects demonstrating my development skills.
            </p>
          </div>

          <div className="row g-4">
            {projects.map((project) => (
              <div className="col-md-6 col-lg-4" key={project.title}>
                <article className="project-card h-100">
                  <div className="project-card-top">
                    <div className="project-icon">
                      <i className={`bi ${project.icon}`}></i>
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-github"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <i className="bi bi-github"></i>
                    </a>
                  </div>

                  <p className="project-category">{project.category}</p>

                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tech">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View Source Code
                    <i className="bi bi-arrow-up-right ms-2"></i>
                  </a>
                </article>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <a
              href="https://github.com/SandeepNandakumar"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light-custom"
            >
              <i className="bi bi-github me-2"></i>
              More on GitHub
            </a>
          </div>
        </div>
      </section>
      ```jsx
{/* ================= CV DOWNLOADS SECTION ================= */}

<section className="section-padding cv-section" id="cv">
  <div className="container">
    <div className="section-heading">
      <p className="section-label">MY RESUME</p>

      <h2>
        Choose Your <span>CV</span>
      </h2>

      <div className="heading-line"></div>

      <p className="section-description heading-description">
        Select the CV that best matches the opportunity you're considering.
      </p>
    </div>

    <div className="row g-4">
      {/* Developer CV */}

      <div className="col-md-6 col-lg-4">
        <div className="cv-card h-100">
          <div className="cv-card-icon">
            <i className="bi bi-code-slash"></i>
          </div>

          <p className="cv-card-label">01 / DEVELOPMENT</p>

          <h3>Developer CV</h3>

          <p className="cv-card-description">
            For .NET Developer, ASP.NET Developer, and Full-Stack Developer
            opportunities.
          </p>

          <div className="cv-card-skills">
            <span>C#</span>
            <span>.NET</span>
            <span>React</span>
          </div>

          <a
            href="/cv/Sandeep_N_S_Developer_CV.pdf"
            className="btn btn-orange cv-download-btn"
            download="Sandeep_N_S_Developer_CV.pdf"
          >
            <i className="bi bi-download me-2"></i>
            Download Developer CV
          </a>
        </div>
      </div>

      {/* IT Support CV */}

      <div className="col-md-6 col-lg-4">
        <div className="cv-card h-100">
          <div className="cv-card-icon">
            <i className="bi bi-pc-display"></i>
          </div>

          <p className="cv-card-label">02 / TECHNICAL SUPPORT</p>

          <h3>IT Support CV</h3>

          <p className="cv-card-description">
            For IT Support Engineer, Helpdesk, Service Desk, and technical
            support opportunities.
          </p>

          <div className="cv-card-skills">
            <span>Windows</span>
            <span>Hardware</span>
            <span>Networking</span>
          </div>

          <a
            href="/cv/Sandeep_N_S_IT_Support_CV.pdf"
            className="btn btn-orange cv-download-btn"
            download="Sandeep_N_S_IT_Support_CV.pdf"
          >
            <i className="bi bi-download me-2"></i>
            Download IT Support CV
          </a>
        </div>
      </div>

      {/* Application Support CV */}

      <div className="col-md-6 col-lg-4">
        <div className="cv-card h-100">
          <div className="cv-card-icon">
            <i className="bi bi-database-gear"></i>
          </div>

          <p className="cv-card-label">03 / APPLICATION SUPPORT</p>

          <h3>Application Support CV</h3>

          <p className="cv-card-description">
            For Application Support, ERP Support, and Production Support
            opportunities.
          </p>

          <div className="cv-card-skills">
            <span>ERP</span>
            <span>SQL Server</span>
            <span>Troubleshooting</span>
          </div>

          <a
            href="/cv/Sandeep_N_S_Application_Support_CV.pdf"
            className="btn btn-orange cv-download-btn"
            download="Sandeep_N_S_Application_Support_CV.pdf"
          >
            <i className="bi bi-download me-2"></i>
            Download Application Support CV
          </a>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* ================= EXPERIENCE SECTION ================= */}

      <section
        className="section-padding experience-section"
        id="experience"
      >
        <div className="container">
          <div className="section-heading">
            <p className="section-label">MY BACKGROUND</p>

            <h2>
              Experience & <span>Education</span>
            </h2>

            <div className="heading-line"></div>
          </div>

          <div className="timeline">
            {/* Professional Experience */}

            <div className="timeline-item">
              <div className="timeline-marker"></div>

              <div className="timeline-card">
                <span className="timeline-date">
                  December 2025 – February 2026
                </span>

                <h3>.NET Developer</h3>

                <h4>Softloom IT Solutions</h4>

                <p>
                  Worked on ERP-based web applications using C#, ASP.NET
                  Web Forms, .NET Framework, and SQL Server.
                </p>

                <ul>
                  <li>
                    Worked on application features and CRUD operations.
                  </li>

                  <li>
                    Assisted with SQL queries, stored procedures, and
                    database integration.
                  </li>

                  <li>
                    Investigated application issues, debugged code, and
                    tested changes.
                  </li>
                </ul>

                <div className="timeline-tags">
                  <span>C#</span>
                  <span>ASP.NET</span>
                  <span>SQL Server</span>
                  <span>ERP</span>
                </div>
              </div>
            </div>

            {/* Development Training */}

            <div className="timeline-item">
              <div className="timeline-marker"></div>

              <div className="timeline-card">
                <span className="timeline-date">
                  .NET Full-Stack Development Training
                </span>

                <h3>.NET Full-Stack Development</h3>

                <h4>Mashup Stack</h4>

                <p>
                  Developed practical knowledge of full-stack web
                  development, including web interfaces, backend
                  functionality, database operations, and API integration.
                </p>

                <div className="timeline-tags">
                  <span>ASP.NET MVC</span>
                  <span>C#</span>
                  <span>React</span>
                  <span>SQL Server</span>
                </div>
              </div>
            </div>

            {/* Education */}

            <div className="timeline-item">
              <div className="timeline-marker"></div>

              <div className="timeline-card">
                <span className="timeline-date">Completed August 2023</span>

                <h3>Master of Computer Applications (MCA)</h3>

                <h4>CHMM College of Advanced Studies, Chavarcode</h4>

                <p>
                  Postgraduate education in computer applications,
                  developing a foundation in software development and
                  computing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}

      <section className="section-padding contact-section" id="contact">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">LET'S CONNECT</p>

            <h2>
              Get In <span>Touch</span>
            </h2>

            <div className="heading-line"></div>

            <p className="section-description heading-description">
              Have an opportunity or a project in mind? I'd be happy to
              connect and discuss how I can contribute.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="contact-card">
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="bi bi-envelope"></i>
                  </div>

                  <div>
                    <h3>Email</h3>

                    <a href="mailto:sandeeepnandakumar@gmail.com">
                      sandeeepnandakumar@gmail.com
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="bi bi-linkedin"></i>
                  </div>

                  <div>
                    <h3>LinkedIn</h3>

                    <a
                      href="https://linkedin.com/in/sandeep-n-s-fullstackdeveloper/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Connect with me on LinkedIn
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="bi bi-github"></i>
                  </div>

                  <div>
                    <h3>GitHub</h3>

                    <a
                      href="https://github.com/SandeepNandakumar"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Explore my repositories
                    </a>
                  </div>
                </div>

                <a
                  href="mailto:sandeep22nandakumar@gmail.com"
                  className="btn btn-orange contact-button"
                >
                  Send Me an Email
                  <i className="bi bi-arrow-right ms-2"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="portfolio-footer">
        <div className="container">
          <div className="footer-content">
            <a href="#home" className="footer-brand">
              Sandeep<span className="text-orange">.</span>
            </a>

            <p>Designed and developed by Sandeep N S</p>

            <div className="footer-socials">
              <a
                href="https://github.com/SandeepNandakumar"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <i className="bi bi-github"></i>
              </a>

              <a
                href="https://linkedin.com/in/sandeep-n-s-fullstackdeveloper/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Sandeep N S All rights
              reserved.
            </span>

            <a href="#home">
              Back to top <i className="bi bi-arrow-up"></i>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
