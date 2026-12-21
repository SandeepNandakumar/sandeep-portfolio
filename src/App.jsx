import { useEffect, useState } from "react";
import "./App.css";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const skillGroups = [
  {
    title: "Frontend",
    icon: "window",
    skills: ["React", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: "code",
    skills: [
      "C#",
      "ASP.NET Core",
      "ASP.NET MVC",
      "ASP.NET Web API",
      "ASP.NET Web Forms",
      ".NET Framework",
    ],
  },
  {
    title: "Database",
    icon: "database",
    skills: [
      "Microsoft SQL Server",
      "SQL Queries",
      "Stored Procedures",
      "Entity Framework Core",
    ],
  },
  {
    title: "Tools",
    icon: "tools",
    skills: ["Git", "GitHub", "Visual Studio", "Visual Studio Code"],
  },
];

const supportAreas = [
  {
    number: "01",
    icon: "window",
    title: "ERP Application Support",
    description: "Helping maintain ERP-based web applications and their workflows.",
    points: [
      "Investigate application issues",
      "Understand workflows and business logic",
      "Assist with module maintenance",
    ],
  },
  {
    number: "02",
    icon: "code",
    title: "Troubleshooting & Debugging",
    description: "Using development knowledge to trace and validate software fixes.",
    points: [
      "Investigate errors and software issues",
      "Debug application behaviour",
      "Validate fixes after changes",
    ],
  },
  {
    number: "03",
    icon: "database",
    title: "Database Support",
    description: "Looking into data issues across SQL Server applications.",
    points: [
      "Write and review SQL queries",
      "Investigate data-related issues",
      "Use stored procedures where appropriate",
    ],
  },
  {
    number: "04",
    icon: "tools",
    title: "Application Maintenance",
    description: "Maintaining core application features and checking changes.",
    points: [
      "Support CRUD functionality",
      "Test application changes",
      "Validate application behaviour",
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "TastyBook",
    category: ".NET + React",
    description:
      "A full-stack recipe management application for discovering and managing recipes, integrated with a separate admin application and a secure ASP.NET Core backend.",
    technologies: [
      "React",
      "C#",
      "ASP.NET Core Web API",
      "ASP.NET Core MVC",
      "Entity Framework Core",
      "SQL Server",
      "JWT",
      "Bootstrap",
    ],
    liveDemo: "https://startling-monstera-5c1249.netlify.app/",
    github: "https://github.com/SandeepNandakumar/Recpie-Management-System",
    icon: "book",
    theme: "recipe",
  },
  {
    number: "02",
    title: "Medical Store Management",
    category: "ASP.NET Core MVC",
    description:
      "A web application for managing medical store information and related records using an MVC architecture.",
    technologies: ["C#", "ASP.NET Core MVC", "Entity Framework Core", "SQL Server"],
    github: "https://github.com/SandeepNandakumar/MedicalStore",
    icon: "database",
    theme: "medical",
  },
  {
    number: "03",
    title: "Bus Booking System",
    category: "Full-stack development",
    description:
      "A bus booking application designed to help users search for buses and manage booking information.",
    technologies: ["React", "C#", ".NET", "SQL Server"],
    github: "https://github.com/SandeepNandakumar/FullStack-BusBooking-System",
    icon: "bus",
    theme: "travel",
  },
];

const cvs = [
  {
    number: "01",
    label: "DEVELOPMENT",
    title: "Full-Stack Developer",
    description:
      "For .NET Developer, ASP.NET Developer, and Full-Stack Developer opportunities.",
    skills: ["C#", ".NET", "React"],
    href: "/CV/SANDEEP.NS.FullStackDeveloper.pdf",
    filename: "SANDEEP.NS.FullStackDeveloper.pdf",
  },
  {
    number: "02",
    label: "TECHNICAL SUPPORT",
    title: "IT Support Engineer",
    description:
      "For IT Support Engineer, Helpdesk, Service Desk, and technical support opportunities.",
    skills: ["Windows", "Hardware", "Networking"],
    href: "/CV/SANDEEP.NS.ITSupportEngineer.pdf",
    filename: "SANDEEP.NS.ITSupportEngineer.pdf",
  },
  {
    number: "03",
    label: "APPLICATION SUPPORT",
    title: "Application Support",
    description:
      "For Application Support, ERP Support, and Production Support opportunities.",
    skills: ["ERP", "SQL Server", "Troubleshooting"],
    href: "/CV/SANDEEP.NS.ApplicationSupport.pdf",
    filename: "SANDEEP.NS.ApplicationSupport.pdf",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Clarify the problem, requirements, and experience the user needs.",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Develop practical solutions with the right frontend, backend, and data tools.",
  },
  {
    number: "03",
    title: "Improve",
    description:
      "Test the result, investigate issues, and refine usability and reliability.",
  },
];

function Icon({ name, className = "size-4" }) {
  const paths = {
    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </>
    ),
    right: (
      <>
        <path d="M4 12h15" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 21h14" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="M18 6 6 18" />
      </>
    ),
    github: (
      <>
        <path d="M8 19c-4.2 1.3-4.2-2.1-5.8-2.6M13.8 21v-3.1a2.7 2.7 0 0 0-.8-2.1c2.8-.3 5.8-1.4 5.8-6.3a4.9 4.9 0 0 0-1.3-3.4 4.6 4.6 0 0 0-.1-3.4s-1.1-.3-3.6 1.3a12.4 12.4 0 0 0-6.5 0C4.8 2.4 3.7 2.7 3.7 2.7a4.6 4.6 0 0 0-.1 3.4 4.9 4.9 0 0 0-1.3 3.4c0 4.9 3 6 5.8 6.3a2.7 2.7 0 0 0-.8 2.1V21" />
      </>
    ),
    linkedin: (
      <>
        <path d="M4 9v11" />
        <path d="M4 5v.1" />
        <path d="M9 20v-6a4 4 0 0 1 8 0v6" />
        <path d="M9 10v10" />
        <path d="M17 14v6" />
      </>
    ),
    window: (
      <>
        <rect x="3" y="4" width="18" height="15" rx="1" />
        <path d="M3 8h18M8 19v2m8-2v2m-5-13h6" />
      </>
    ),
    code: (
      <>
        <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-10-4 12" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
    tools: (
      <>
        <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4l-3.1 3.1-3-3z" />
        <path d="m15 4 5 5" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
        <path d="M4 5.5v16M8 7h8m-8 4h8" />
      </>
    ),
    bus: (
      <>
        <path d="M5 17V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12M5 10h14M5 15h14M7 20h2m6 0h2" />
        <circle cx="7.5" cy="17.5" r="1" />
        <circle cx="16.5" cy="17.5" r="1" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      {paths[name] || paths.arrow}
    </svg>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article
      className="project-card group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent/40 reveal-on-scroll"
      style={{ "--reveal-order": index }}
    >
      <div
        className={`project-art project-art--${project.theme} relative aspect-[4/3] overflow-hidden`}
        aria-hidden="true"
      >
        <div className="project-art-grid pointer-events-none absolute inset-0"></div>
        <div className="project-art-content relative flex h-full flex-col justify-between p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
              Project / {project.number}
            </span>
            <Icon name={project.icon} className="size-6 text-accent-light" />
          </div>
          <div>
            <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-ink-muted">
              {project.category}
            </p>
            <p className="max-w-[18ch] font-editorial text-3xl leading-none tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {project.title}
            </p>
          </div>
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Selected work
          </span>
        </div>
      </div>

      <div className="flex h-full flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="m-0 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-light">
            {project.category}
          </p>
          <span className="font-editorial text-sm text-ink-muted">
            {project.number}
          </span>
        </div>
        <h3 className="mb-3 font-editorial text-3xl font-normal leading-tight tracking-tight text-ink sm:text-4xl">
          {project.title}
        </h3>
        <p className="mb-5 max-w-xl text-sm leading-7 text-ink-soft">
          {project.description}
        </p>
        <ul className="mb-6 flex flex-wrap gap-2 p-0">
          {project.technologies.map((technology) => (
            <li
              className="list-none rounded-full border border-white/10 bg-elevated px-2.5 py-1 text-[10px] text-ink-soft"
              key={technology}
            >
              {technology}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
          {project.liveDemo && (
            <a
              className="inline-flex min-h-11 items-center gap-3 border-b border-accent/50 text-xs font-semibold text-accent-light transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
              <Icon name="arrow" className="size-4" />
            </a>
          )}
          <a
            className="inline-flex min-h-11 items-center gap-3 border-b border-ink/50 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            View repository
            <Icon name="arrow" className="size-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-on-scroll");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    document.documentElement.classList.add("reveal-ready");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const sections = navigation
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="site-nav sticky top-0 z-50 border-b border-white/10 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex min-h-[76px] w-[calc(100%-2rem)] max-w-7xl items-center justify-between gap-6 sm:w-[calc(100%-3rem)]">
          <a
            className="flex items-baseline gap-2 text-xl font-bold tracking-tight text-ink"
            href="#home"
            onClick={closeMenu}
          >
            Sandeep<span className="text-accent">.</span>
            <span className="hidden text-[9px] font-semibold tracking-[0.16em] text-ink-muted sm:inline">
              N S / DEVELOPER
            </span>
          </a>

          <button
            className="inline-flex size-11 items-center justify-center border border-ink/15 bg-transparent text-ink transition-colors hover:border-accent hover:text-accent lg:hidden"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="portfolio-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} className="size-5" />
          </button>

          <div
            id="portfolio-navigation"
            className={`${menuOpen ? "grid" : "hidden"} absolute inset-x-4 top-full gap-0 border-x border-b border-white/10 bg-elevated px-5 pb-5 pt-2 shadow-lg shadow-black/30 lg:static lg:flex lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
          >
            {navigation.map(([label, href]) => (
              <a
                className={`nav-link border-b border-white/10 py-3 text-xs font-semibold text-ink-soft transition-colors hover:text-ink lg:border-0 lg:py-2 ${activeSection === href.slice(1) ? "nav-link--active text-accent" : ""}`}
                aria-current={activeSection === href.slice(1) ? "location" : undefined}
                href={href}
                key={label}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
            <a
              className="mt-4 inline-flex min-h-10 items-center justify-between gap-4 rounded-full bg-accent px-4 text-xs font-bold text-paper transition-colors hover:bg-accent-bright lg:mt-0"
              href="/CV/SANDEEP.NS.FullStackDeveloper.pdf"
              download="SANDEEP.NS.FullStackDeveloper.pdf"
              onClick={closeMenu}
            >
              Download Resume
              <Icon name="download" className="size-4" />
            </a>
          </div>
        </div>
      </nav>

      <main>
        <section
          className="hero-section"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="hero-entrance hero-delay-1 mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-accent-light">
                <span className="h-px w-8 bg-accent"></span>
                HELLO, I&apos;M
              </p>

              <p className="hero-entrance hero-delay-1 mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-3 py-2 text-[9px] font-bold tracking-[0.12em] text-ink-soft">
                <span className="size-1.5 rounded-full bg-accent"></span>
                OPEN TO OPPORTUNITIES
              </p>

              <h1
                className="hero-title hero-entrance hero-delay-2 m-0 text-ink"
                id="hero-title"
              >
                <span className="hero-name-first">Sandeep</span>{" "}
                <span className="hero-name-last text-accent-light">N S</span>
              </h1>

              <p className="hero-role hero-entrance hero-delay-2 mb-0 mt-5 text-ink">
                <span className="text-accent">.NET</span> Developer
              </p>

              <p className="hero-entrance hero-delay-2 mb-0 mt-2 text-xs font-semibold tracking-[0.08em] text-ink-muted sm:text-sm">
                Full-Stack Developer <span className="px-2 text-accent">/</span>{" "}
                C# · ASP.NET Core · React
              </p>

              <p className="hero-entrance hero-delay-2 mt-5 max-w-lg text-sm leading-7 text-ink-soft sm:text-base sm:leading-8">
                I build modern web applications with C#, ASP.NET Core, React,
                and SQL Server, turning ideas into practical digital solutions.
              </p>

              <div className="hero-entrance hero-delay-3 mt-7 flex flex-wrap gap-3">
                <a
                  className="primary-button inline-flex min-h-12 items-center justify-center gap-5 rounded-full bg-accent px-6 text-xs font-bold text-paper transition duration-200 hover:-translate-y-0.5 hover:bg-accent-bright"
                  href="#projects"
                >
                  View My Projects
                  <Icon name="arrow" className="size-4" />
                </a>
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-5 rounded-full border border-white/15 bg-white/5 px-6 text-xs font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white/10"
                  href="#contact"
                >
                  Let&apos;s Connect
                  <Icon name="right" className="size-4" />
                </a>
              </div>

              <div className="hero-entrance hero-delay-4 mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted">
                <a
                  className="transition-colors hover:text-accent"
                  href="https://github.com/SandeepNandakumar"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <span className="h-4 w-px bg-ink/20" aria-hidden="true"></span>
                <a
                  className="transition-colors hover:text-accent"
                  href="https://linkedin.com/in/sandeep-n-s-fullstackdeveloper/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <span className="h-4 w-px bg-ink/20" aria-hidden="true"></span>
                <a
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                  href="/CV/SANDEEP.NS.FullStackDeveloper.pdf"
                  download="SANDEEP.NS.FullStackDeveloper.pdf"
                >
                  Download CV
                  <Icon name="download" className="size-3.5" />
                </a>
              </div>
            </div>

            <div className="hero-visual hero-entrance hero-delay-3">
              <div className="hero-glow" aria-hidden="true"></div>
              <div className="hero-orbit hero-orbit--outer" aria-hidden="true"></div>
              <div className="hero-orbit hero-orbit--inner" aria-hidden="true"></div>
              <figure className="hero-illustration-frame">
                <img
                  className="hero-illustration-image"
                  src="/image/developer-seated-hero.png"
                  alt="3D-style developer seated with a laptop"
                  width="735"
                  height="749"
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption className="hero-illustration-caption">
                  Full-stack developer
                </figcaption>
              </figure>
              <div className="hero-tech-badge hero-tech-badge--dotnet" aria-hidden="true">.NET</div>
              <div className="hero-tech-badge hero-tech-badge--csharp" aria-hidden="true">C#</div>
              <div className="hero-tech-badge hero-tech-badge--react" aria-hidden="true">React</div>
              <div className="hero-tech-badge hero-tech-badge--sql" aria-hidden="true">SQL Server</div>
            </div>
          </div>
        </section>

        <section
          className="bg-paper-deep py-16 sm:py-20 lg:py-24"
          aria-labelledby="dashboard-title"
        >
          <div className="mx-auto grid w-[calc(100%-2rem)] max-w-7xl grid-cols-1 items-center gap-9 sm:w-[calc(100%-3rem)] lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div className="reveal-on-scroll">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                In practice / 01
              </p>
              <h2
                className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.06em] text-ink sm:text-6xl"
                id="dashboard-title"
              >
                Software, data
                <br />
                <em className="text-accent">and workflows.</em>
              </h2>
              <p className="mb-0 mt-5 max-w-sm text-sm leading-7 text-ink-soft">
                A snapshot of development and application-support work, from
                data-backed features to practical troubleshooting.
              </p>
            </div>

            <div className="code-editor-card reveal-on-scroll">
              <div className="flex min-h-12 items-center gap-3 border-b border-ink/10 bg-paper px-4">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full bg-accent"></span>
                  <span className="size-2 rounded-full bg-accent/70"></span>
                  <span className="size-2 rounded-full bg-accent/40"></span>
                </div>
                <span className="text-[11px] text-ink-soft">Developer.cs</span>
                <span className="ml-auto text-[10px] text-accent">C#</span>
              </div>

              <div
                className="overflow-x-auto bg-elevated px-3 py-5 font-mono text-[10px] leading-7 text-ink sm:px-5 sm:text-xs"
                aria-label="C sharp developer profile"
              >
                <div className="min-w-[370px]">
                  <p className="m-0"><span className="text-accent-light">public class</span> <span className="text-ink">Developer</span></p>
                  <p className="m-0">{"{"}</p>
                  <p className="m-0 pl-4"><span className="text-accent-light">public string</span> Name = <span className="text-accent">&quot;Sandeep&quot;</span>;</p>
                  <p className="m-0 pl-4"><span className="text-accent-light">public string</span> Role = <span className="text-accent">&quot;.NET / Full-Stack&quot;</span>;</p>
                  <p className="m-0 pl-4"><span className="text-accent-light">public string</span> Database = <span className="text-accent">&quot;SQL Server&quot;</span>;</p>
                  <p className="m-0 pl-4"><span className="text-accent-light">public string</span> Focus = <span className="text-accent">&quot;ERP &amp; Web&quot;</span>;</p>
                  <p className="m-0">{"}"}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-ink/10 bg-paper px-4 py-3">
                {[".NET", "React", "C#", "SQL Server"].map((item) => (
                  <span
                    className="border border-ink/15 px-2 py-1 text-[9px] text-ink-soft"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 bg-charcoal px-4 py-2.5 text-[9px] text-paper-light">
                <span>Ready to build &amp; improve</span>
                <span>DEV + ERP</span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-32"
          id="support"
          aria-labelledby="support-title"
        >
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 max-w-3xl reveal-on-scroll sm:mb-14">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                APPLICATION SUPPORT
              </p>
              <h2
                className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl"
                id="support-title"
              >
                Application &amp; Technical Support
              </h2>
              <p className="mb-0 mt-5 max-w-2xl text-sm leading-7 text-ink-soft">
                Combining development knowledge with practical troubleshooting
                to investigate application issues, support ERP systems, and
                help maintain reliable software.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {supportAreas.map((area, index) => (
                <article
                  className="support-card reveal-on-scroll"
                  key={area.number}
                  style={{ "--reveal-order": index }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="support-card-icon" aria-hidden="true">
                      <Icon name={area.icon} className="size-[18px]" />
                    </span>
                    <span className="support-card-number">{area.number}</span>
                  </div>
                  <h3 className="support-card-title">{area.title}</h3>
                  <p className="support-card-description">{area.description}</p>
                  <ul className="support-card-points">
                    {area.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-paper-deep py-20 sm:py-24 lg:py-32" id="about">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 reveal-on-scroll sm:mb-14">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                01 / ABOUT ME
              </p>
              <h2 className="m-0 max-w-4xl font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl">
                Building useful things with code.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
              <div className="reveal-on-scroll">
                <h3 className="mb-4 font-editorial text-2xl font-normal leading-snug text-ink sm:text-3xl">
                  A developer focused on useful solutions.
                </h3>
                <p className="mb-4 max-w-2xl text-sm leading-7 text-ink-soft">
                  I&apos;m a developer focused on building web applications
                  using C#, ASP.NET Core, React, and SQL Server. I enjoy solving
                  practical problems, learning new technologies, and creating
                  applications that are reliable, maintainable, and easy to use.
                </p>
                <p className="mb-6 max-w-2xl text-sm leading-7 text-ink-soft">
                  I have contributed to ERP-based application development,
                  including student-management features, and enjoy working
                  across the interface, application logic, and data layer.
                </p>
                <a
                  className="inline-flex items-center gap-3 text-xs font-semibold text-accent transition-all hover:gap-4 hover:text-accent-bright"
                  href="https://github.com/SandeepNandakumar"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore my repositories
                  <Icon name="arrow" className="size-4" />
                </a>
              </div>

              <dl className="m-0 border-t border-ink/15 reveal-on-scroll">
                {[
                  ["Education", "Master of Computer Applications"],
                  ["Focus", ".NET & full-stack development"],
                  ["Experience", "ERP application development"],
                  ["Based in", "United Arab Emirates"],
                ].map(([label, value]) => (
                  <div
                    className="grid grid-cols-[100px_1fr] gap-4 border-b border-ink/15 py-4 sm:grid-cols-[125px_1fr]"
                    key={label}
                  >
                    <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                      {label}
                    </dt>
                    <dd className="m-0 text-xs font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-32" id="experience">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 reveal-on-scroll sm:mb-14">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                03 / EXPERIENCE
              </p>
              <h2 className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl">
                Learning, building,
                <br />
                <em className="text-accent">and improving.</em>
              </h2>
            </div>

            <div className="ml-auto max-w-4xl border-l border-ink/15">
              <article className="relative border-b border-ink/15 pb-10 pl-6 reveal-on-scroll sm:pl-10">
                <span className="absolute -left-[5px] top-1 size-2.5 rounded-full bg-accent ring-4 ring-paper"></span>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.15em] text-accent">
                  December 2025 – February 2026
                </p>
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="m-0 font-editorial text-3xl font-normal text-ink sm:text-4xl">
                      Developer
                    </h3>
                    <p className="mb-4 mt-1 text-xs font-semibold text-ink-soft">
                      SoftLoom IT Solutions
                    </p>
                  </div>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    EduLoom Pro ERP
                  </span>
                </div>
                <p className="mb-3 max-w-3xl text-sm leading-7 text-ink-soft">
                  Contributed to Student Management functionality and ERP-based
                  web application features using C#, ASP.NET Web Forms,
                  .NET Framework, and SQL Server.
                </p>
                <ul className="mb-5 space-y-2 pl-4 text-xs leading-6 text-ink-soft marker:text-accent">
                  <li>Implemented and maintained CRUD functionality.</li>
                  <li>
                    Worked with SQL queries, basic stored procedures, and
                    database integration.
                  </li>
                  <li>Assisted with debugging, troubleshooting, and testing changes.</li>
                </ul>
                <div className="flex flex-wrap gap-2">
                  {["C#", "ASP.NET Web Forms", ".NET Framework", "SQL Server"].map(
                    (item) => (
                      <span
                        className="border border-ink/15 px-2.5 py-1 text-[9px] text-ink-soft"
                        key={item}
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </article>

              <article className="relative border-b border-ink/15 py-10 pl-6 reveal-on-scroll sm:pl-10">
                <span className="absolute -left-[5px] top-11 size-2.5 rounded-full bg-accent ring-4 ring-paper"></span>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.15em] text-accent">
                  Development training
                </p>
                <h3 className="m-0 font-editorial text-3xl font-normal text-ink sm:text-4xl">
                  .NET Full-Stack Development
                </h3>
                <p className="mb-4 mt-1 text-xs font-semibold text-ink-soft">
                  Mashup Stack
                </p>
                <p className="mb-4 max-w-3xl text-sm leading-7 text-ink-soft">
                  Practical learning in web interfaces, backend functionality,
                  database operations, and API integration.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["ASP.NET MVC", "C#", "React", "SQL Server"].map((item) => (
                    <span
                      className="border border-ink/15 px-2.5 py-1 text-[9px] text-ink-soft"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>

              <article className="relative pt-10 pl-6 reveal-on-scroll sm:pl-10">
                <span className="absolute -left-[5px] top-11 size-2.5 rounded-full bg-accent ring-4 ring-paper"></span>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.15em] text-accent">
                  Completed August 2023
                </p>
                <h3 className="m-0 font-editorial text-3xl font-normal text-ink sm:text-4xl">
                  Master of Computer Applications
                </h3>
                <p className="mb-2 mt-1 text-xs font-semibold text-ink-soft">
                  CHMM College of Advanced Studies, Chavarcode
                </p>
                <p className="mb-0 max-w-3xl text-sm leading-7 text-ink-soft">
                  Postgraduate education in computer applications, with a
                  foundation in software development and computing.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-paper-deep py-20 sm:py-24 lg:py-32" id="skills">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 flex flex-col gap-5 reveal-on-scroll sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                  02 / MY TOOLKIT
                </p>
                <h2 className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl">
                  Technologies I
                  <br />
                  <em className="text-accent">Work With</em>
                </h2>
              </div>
              <p className="mb-1 max-w-sm text-sm leading-7 text-ink-soft">
                Tools and technologies I use to build, maintain, and improve
                web applications.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((group, index) => (
                <article
                  className="skill-category-card reveal-on-scroll"
                  key={group.title}
                  style={{ "--reveal-order": index }}
                >
                  <div className="skill-category-heading">
                    <span className="skill-category-icon" aria-hidden="true">
                      <Icon name={group.icon} className="size-[18px]" />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="skill-badges">
                    {group.skills.map((skill) => (
                      <li className="skill-badge" key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-32" id="projects">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 flex flex-col gap-5 reveal-on-scroll sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                  04 / SELECTED PROJECTS
                </p>
                <h2 className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl">
                  Things I&apos;ve
                  <br />
                  <em className="text-accent">built.</em>
                </h2>
              </div>
              <p className="mb-1 max-w-sm text-sm leading-7 text-ink-soft">
                A selection of projects that demonstrate my approach to
                full-stack development and practical problem-solving.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, index) => (
                <ProjectCard
                  index={index}
                  key={project.title}
                  project={project}
                />
              ))}
            </div>

            <div className="mt-10 flex flex-col justify-between gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center">
              <span className="text-xs text-ink-muted">
                More work and source code
              </span>
              <a
                className="inline-flex items-center gap-3 text-xs font-semibold text-accent transition-all hover:gap-4 hover:text-accent-bright"
                href="https://github.com/SandeepNandakumar"
                target="_blank"
                rel="noreferrer"
              >
                Explore GitHub
                <Icon name="arrow" className="size-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="process-section bg-paper-deep py-16 sm:py-20 lg:py-24" aria-labelledby="process-title">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 flex flex-col gap-5 reveal-on-scroll sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                  HOW I WORK
                </p>
                <h2
                  className="m-0 max-w-2xl font-editorial text-4xl font-normal leading-[1.02] tracking-[-0.06em] text-ink sm:text-6xl"
                  id="process-title"
                >
                  How I approach a project.
                </h2>
              </div>
              <p className="mb-1 max-w-sm text-sm leading-7 text-ink-soft">
                A straightforward process for turning requirements into useful,
                reliable software.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
              {processSteps.map((step, index) => (
                <article
                  className="process-step reveal-on-scroll"
                  key={step.number}
                  style={{ "--reveal-order": index }}
                >
                  <p className="mb-5 font-editorial text-5xl text-accent">
                    {step.number}
                  </p>
                  <h3 className="mb-2 text-base font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mb-0 max-w-sm text-sm leading-7 text-ink-soft">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-paper-deep py-20 sm:py-24 lg:py-32" id="cv">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)]">
            <div className="mb-10 reveal-on-scroll sm:mb-14">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                CV downloads
              </p>
              <h2 className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-ink sm:text-7xl">
                Choose the
                <br />
                <em className="text-accent">right profile.</em>
              </h2>
              <p className="mb-0 mt-5 max-w-md text-sm leading-7 text-ink-soft">
                Download the CV that best matches the opportunity.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {cvs.map((cv, index) => (
                <article
                  className="cv-card flex min-h-[300px] flex-col border-t-2 border-accent bg-surface p-5 transition-transform duration-300 hover:-translate-y-1 hover:border-accent-bright sm:p-6 reveal-on-scroll"
                  key={cv.href}
                  style={{ "--reveal-order": index }}
                >
                  <p className="mb-5 text-[9px] font-bold uppercase tracking-[0.16em] text-accent">
                    {cv.number} <span className="text-ink-muted">/ {cv.label}</span>
                  </p>
                  <h3 className="mb-3 font-editorial text-2xl font-normal text-ink">
                    {cv.title}
                  </h3>
                  <p className="mb-5 text-xs leading-6 text-ink-soft">
                    {cv.description}
                  </p>
                  <ul className="mb-6 mt-auto flex flex-wrap gap-2 p-0">
                    {cv.skills.map((skill) => (
                      <li
                        className="list-none border border-ink/15 px-2 py-1 text-[9px] text-ink-soft"
                        key={skill}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="inline-flex min-h-11 items-center justify-between gap-4 rounded-full bg-accent px-4 text-xs font-bold text-paper transition-colors hover:bg-accent-bright"
                    href={cv.href}
                    download={cv.filename}
                  >
                    Download PDF
                    <Icon name="download" className="size-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-charcoal py-20 text-paper-light sm:py-24 lg:py-32" id="contact">
          <div className="mx-auto grid w-[calc(100%-2rem)] max-w-7xl grid-cols-1 gap-10 sm:w-[calc(100%-3rem)] lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-24">
            <div className="reveal-on-scroll">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.2em] text-accent-light">
                GET IN TOUCH
              </p>
              <h2 className="m-0 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.07em] text-paper-light sm:text-7xl">
                Have a project or
                <br />
                <em className="text-accent-light">opportunity in mind?</em>
              </h2>
              <p className="mb-6 mt-5 max-w-lg text-sm leading-7 text-paper-light/70">
                I&apos;m open to discussing developer opportunities and
                projects where I can contribute, learn, and build useful
                solutions.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  className="inline-flex min-h-12 items-center gap-5 rounded-full bg-accent px-5 text-xs font-bold text-paper transition-colors hover:bg-accent-bright"
                  href="mailto:sandeeepnandakumar@gmail.com"
                >
                  Contact Me
                  <Icon name="arrow" className="size-4" />
                </a>
                <a
                  className="inline-flex min-h-12 items-center gap-3 rounded-full border border-white/15 px-5 text-xs font-semibold text-paper-light transition-colors hover:border-accent/50 hover:bg-white/5"
                  href="https://linkedin.com/in/sandeep-n-s-fullstackdeveloper/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect on LinkedIn
                  <Icon name="arrow" className="size-4" />
                </a>
              </div>
            </div>

            <div className="border-t border-paper-light/25 reveal-on-scroll">
              <a
                className="grid min-h-[68px] grid-cols-[72px_1fr_auto] items-center gap-2 border-b border-paper-light/20 text-xs text-paper-light transition-colors hover:text-accent-light sm:grid-cols-[100px_1fr_auto] sm:gap-3"
                href="mailto:sandeeepnandakumar@gmail.com"
              >
                <span className="text-[8px] font-bold tracking-[0.12em] text-paper-light/50">
                  01 / EMAIL
                </span>
                <span className="break-all">sandeeepnandakumar@gmail.com</span>
                <Icon name="arrow" className="size-4 text-accent-light" />
              </a>
              <a
                className="grid min-h-[68px] grid-cols-[72px_1fr_auto] items-center gap-2 border-b border-paper-light/20 text-xs text-paper-light transition-colors hover:text-accent-light sm:grid-cols-[100px_1fr_auto] sm:gap-3"
                href="https://linkedin.com/in/sandeep-n-s-fullstackdeveloper/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="text-[8px] font-bold tracking-[0.12em] text-paper-light/50">
                  02 / LINKEDIN
                </span>
                <span>Connect professionally</span>
                <Icon name="arrow" className="size-4 text-accent-light" />
              </a>
              <a
                className="grid min-h-[68px] grid-cols-[72px_1fr_auto] items-center gap-2 border-b border-paper-light/20 text-xs text-paper-light transition-colors hover:text-accent-light sm:grid-cols-[100px_1fr_auto] sm:gap-3"
                href="https://github.com/SandeepNandakumar"
                target="_blank"
                rel="noreferrer"
              >
                <span className="text-[8px] font-bold tracking-[0.12em] text-paper-light/50">
                  03 / GITHUB
                </span>
                <span>Explore my repositories</span>
                <Icon name="arrow" className="size-4 text-accent-light" />
              </a>
              <div className="grid min-h-[68px] grid-cols-[72px_1fr] items-center gap-2 border-b border-paper-light/20 text-xs text-paper-light sm:grid-cols-[100px_1fr] sm:gap-3">
                <span className="text-[8px] font-bold tracking-[0.12em] text-paper-light/50">
                  04 / LOCATION
                </span>
                <span className="inline-flex items-center gap-2">
                  <Icon name="location" className="size-4 text-accent-light" />
                  United Arab Emirates
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-paper-deep px-4 pb-6 text-ink-muted sm:px-6">
        <div className="mx-auto max-w-7xl border-t border-white/10 pt-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <a className="text-base font-bold text-ink" href="#home">
                Sandeep<span className="text-accent">.</span>
              </a>
              <p className="mb-0 mt-1 text-[10px]">.NET Developer · Full-Stack Developer</p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
              {navigation.slice(1).map(([label, href]) => (
                <a
                  className="text-xs transition-colors hover:text-accent"
                  href={href}
                  key={label}
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs">
              <a className="transition-colors hover:text-accent" href="mailto:sandeeepnandakumar@gmail.com">Email</a>
              <a
                className="transition-colors hover:text-accent"
                href="https://linkedin.com/in/sandeep-n-s-fullstackdeveloper/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="transition-colors hover:text-accent"
                href="https://github.com/SandeepNandakumar"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <p className="m-0 text-[10px]">
              © {new Date().getFullYear()} Sandeep N S. All rights reserved.
            </p>
            <a
              className="inline-flex items-center gap-2 text-[10px] transition-colors hover:text-accent"
              href="#home"
            >
              Back to top <Icon name="arrow" className="size-3.5 -rotate-45" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
