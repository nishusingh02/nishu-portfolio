"use client";

import dynamic from "next/dynamic";
import {
  startTransition,
  useEffect,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  BrainCircuit,
  Code2,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Menu,
  Sparkles,
  Terminal,
  Users,
  X,
} from "lucide-react";

const NeuralScene = dynamic(() => import("./components/neural-scene"), {
  ssr: false,
  loading: () => (
    <div className="neural-loading" aria-hidden="true">
      <span className="neural-fallback-orbit neural-fallback-orbit-a" />
      <span className="neural-fallback-orbit neural-fallback-orbit-b" />
      <span className="neural-fallback-core" />
    </div>
  ),
});

const navigation = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const skills = [
  {
    name: "Programming Languages",
    icon: Code2,
    items: ["Python", "Java", "SQL", "JavaScript", "C", "C++"],
  },
  {
    name: "Backend & APIs",
    icon: Database,
    items: ["REST APIs", "Flask", "Django", "API Integration", "CRUD Operations"],
  },
  {
    name: "AI & Technologies",
    icon: BrainCircuit,
    items: [
      "Generative AI",
      "LLMs",
      "RAG",
      "LangChain",
      "FAISS",
      "OpenAI API",
      "Embeddings",
    ],
  },
  {
    name: "Software & Tools",
    icon: Terminal,
    items: ["OOPs", "DSA", "React.js", "Streamlit", "Git", "GitHub", "Docker"],
  },
  {
    name: "Testing",
    icon: Sparkles,
    items: [
      "API Testing",
      "Application Testing",
      "Selenium Fundamentals",
      "Debugging",
    ],
  },
];

const experiences = [
  {
    company: "Hero Future Energies",
    location: "Delhi, India",
    position: "Senior Engineer – AI & Digitalization",
    duration: "June 2025 – Present",
    current: true,
    points: [
      "Contribute to the development and enhancement of a Computerized Maintenance Management System (CMMS) for enterprise operations.",
      "Coordinate with developers to implement new features, resolve application issues, and improve system functionality.",
      "Perform bug testing, troubleshoot application issues, and validate enhancements to improve software reliability.",
      "Assist with code deployment and release activities, supporting application updates and production stability.",
    ],
  },
  {
    company: "Web2Attract",
    location: "Gurgaon, India",
    position: "Web Developer Intern",
    duration: "August 2023 – September 2023",
    current: false,
    points: [
      "Developed responsive web interfaces using HTML, CSS, JavaScript, WordPress, and Divi Builder.",
      "Customized and debugged frontend components to improve website functionality, usability, and responsiveness.",
    ],
  },
];

type Project = {
  number: string;
  name: string;
  category: string;
  kind: "api" | "rag";
  description: string;
  details: string[];
  technologies: string[];
  github: string;
};

const projects: Project[] = [
  {
    number: "01",
    name: "Flask App Management API",
    category: "Backend Development",
    kind: "api",
    description:
      "Built REST APIs for CRUD operations using Flask and SQLite to support application data management. Integrated OpenAI API functionality and implemented modular backend components with environment-based configuration.",
    details: [
      "Implemented RESTful CRUD endpoints.",
      "Integrated OpenAI API functionality.",
      "Worked on API debugging, CORS configuration and backend integration.",
    ],
    technologies: ["Python", "Flask", "SQLite", "REST APIs", "OpenAI API"],
    github: "https://github.com/nishusingh02/rest-api",
  },
  {
    number: "02",
    name: "PDF Q&A using RAG",
    category: "Generative AI",
    kind: "rag",
    description:
      "Built a Python-based Retrieval-Augmented Generation application to retrieve relevant information from uploaded PDF documents and generate contextual responses.",
    details: [
      "Implemented document processing and embedding generation.",
      "Used FAISS for semantic search and retrieval.",
      "Integrated retrieval and LLM response generation through Streamlit.",
    ],
    technologies: [
      "Python",
      "LangChain",
      "FAISS",
      "OpenAI Embeddings",
      "Streamlit",
    ],
    github: "",
  },
];

const certifications = [
  {
    name: "Machine Learning Specialization",
    organization: "Stanford University – Coursera",
    detail: "Supervised & Unsupervised Machine Learning",
  },
  {
    name: "Java, Python & C Programming",
    organization: "IIT Bombay – Spoken Tutorial Program",
    detail: "Programming language certifications",
  },
  {
    name: "Blockchain Basics",
    organization: "IBM",
    detail: "Foundational blockchain concepts and smart contract development",
  },
];

const coreStack = [
  "Python",
  "Java",
  "JavaScript",
  "SQL",
  "React.js",
  "Flask",
  "Django",
  "Generative AI",
  "LLMs",
  "RAG",
  "LangChain",
  "FAISS",
  "Docker",
  "Git",
];

const techGlyphs: Record<string, string> = {
  Python: "PY",
  Java: "JV",
  JavaScript: "JS",
  SQL: "DB",
  "React.js": "RE",
  Flask: "FL",
  Django: "DJ",
  "Generative AI": "AI",
  LLMs: "LM",
  RAG: "RG",
  LangChain: "LC",
  FAISS: "FA",
  Docker: "DK",
  Git: "GT",
};

const fade: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(5px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function SectionHeading({
  number,
  label,
  children,
}: {
  number: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={fade}
      className="section-heading"
    >
      <p className="section-kicker">
        <span>{number}</span>
        <span className="section-kicker-line" />
        {label}
      </p>
      <h2>{children}</h2>
    </motion.div>
  );
}

function RevealWord({
  text,
  delay,
  reducedMotion,
  className = "",
}: {
  text: string;
  delay: number;
  reducedMotion: boolean;
  className?: string;
}) {
  return (
    <span className={`hero-word ${className}`} aria-hidden="true">
      {Array.from(text).map((character, index) => (
        <motion.span
          key={`${text}-${index}`}
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: "110%", filter: "blur(8px)" }
          }
          animate={
            reducedMotion
              ? undefined
              : { opacity: 1, y: "0%", filter: "blur(0px)" }
          }
          transition={{
            delay: delay + index * 0.035,
            duration: 0.62,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="hero-character"
        >
          {character}
        </motion.span>
      ))}
    </span>
  );
}

function ProjectBlueprint({
  kind,
}: {
  kind: "api" | "rag";
}) {
  return (
    <div className={`project-blueprint blueprint-${kind}`} aria-hidden="true">
      <div className="blueprint-topline">
        <span>{kind === "api" ? "ROUTE / DATA FLOW" : "DOCUMENT / RETRIEVAL FLOW"}</span>
        <span>SYS.0{kind === "api" ? "1" : "2"}</span>
      </div>
      {kind === "api" ? (
        <div className="api-diagram">
          <div className="diagram-node api-node">REST<br />ROUTES</div>
          <span className="diagram-link diagram-link-a" />
          <div className="diagram-node api-node api-node-center">CRUD</div>
          <span className="diagram-link diagram-link-b" />
          <div className="diagram-node api-node api-node-right">SQLITE<br />DATA</div>
          <span className="diagram-code">{`{ }`}</span>
        </div>
      ) : (
        <div className="rag-diagram">
          <div className="rag-document">
            <span />
            <span />
            <span />
            <span />
            <b>PDF</b>
          </div>
          <span className="rag-connector rag-connector-a" />
          <div className="rag-vector">VECTOR<br />SEARCH</div>
          <span className="rag-connector rag-connector-b" />
          <div className="rag-response">LLM<br />RESPONSE</div>
        </div>
      )}
      <div className="blueprint-footer">
        <span>STRUCTURE / {kind === "api" ? "BACKEND" : "GENAI"}</span>
        <span className="blueprint-signal" />
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [year, setYear] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState("");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    startTransition(() => {
      setYear(new Date().getFullYear());
    });
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const sections = navigation
      .map(([, href]) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const currentSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (currentSection) setActiveSection(currentSection.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  function navigateToSection(
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    event.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    window.history.pushState(null, "", href);
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setActiveSection(href.slice(1));
    setMenuOpen(false);
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="cyber-shell">
        <nav className="site-nav" aria-label="Primary navigation">
          <div className="nav-inner">
            <a
              href="#top"
              onClick={(event) => navigateToSection(event, "#top")}
              className="brand-mark"
              aria-label="Nishu Singh, home"
            >
              NS<span>.</span>
            </a>

            <div className="nav-system-label" aria-hidden="true">
              <span className="nav-live-dot" />
              <span>SOFTWARE / AI</span>
              <span className="nav-label-divider">—</span>
              <span>DELHI, IN</span>
            </div>

            <div className="nav-links">
              {navigation.map(([name, href], index) => (
                <a
                  key={name}
                  href={href}
                  onClick={(event) => navigateToSection(event, href)}
                  aria-current={
                    activeSection === href.slice(1) ? "location" : undefined
                  }
                  className={`nav-link ${
                    activeSection === href.slice(1) ? "is-active" : ""
                  }`}
                >
                  <span className="nav-link-number">0{index + 1}</span>
                  {name}
                </a>
              ))}
            </div>

            <a
              href="#contact"
              onClick={(event) => navigateToSection(event, "#contact")}
              className="nav-contact"
            >
              CONNECT <ArrowUpRight size={14} />
            </a>

            <button
              className="nav-menu-button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {menuOpen && (
              <motion.div
                id="mobile-navigation"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="mobile-nav-panel"
              >
                <div className="mobile-nav-links">
                  {navigation.map(([name, href], index) => (
                    <a
                      key={name}
                      href={href}
                      onClick={(event) => navigateToSection(event, href)}
                      aria-current={
                        activeSection === href.slice(1) ? "location" : undefined
                      }
                    >
                      <span>0{index + 1}</span>
                      {name}
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        <section id="top" className="hero-section">
          <div className="hero-grid-overlay" aria-hidden="true" />
          <div className="hero-ambient hero-ambient-a" aria-hidden="true" />
          <div className="hero-ambient hero-ambient-b" aria-hidden="true" />
          <div className="hero-container page-width">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1, delayChildren: 0.1 },
                },
              }}
            >
              <motion.p variants={fade} className="hero-overline">
                <span>01</span> NISHU SINGH / DIGITAL ENGINEERING
              </motion.p>

              <motion.div variants={fade} className="hero-role-status">
                <span className="status-pulse">
                  <Activity size={12} />
                </span>
                <span>CURRENT ROLE</span>
                <i />
                <span>AI & DIGITALIZATION</span>
              </motion.div>

              <h1 aria-label="Software Engineer" className="hero-title">
                <RevealWord
                  text="SOFTWARE"
                  delay={0.14}
                  reducedMotion={Boolean(prefersReducedMotion)}
                />
                <RevealWord
                  text="ENGINEER"
                  delay={0.45}
                  reducedMotion={Boolean(prefersReducedMotion)}
                  className="hero-title-accent"
                />
              </h1>

              <motion.p variants={fade} className="hero-focus">
                SOFTWARE DEVELOPMENT <span>/</span> BACKEND ENGINEERING{" "}
                <span>/</span> GENERATIVE AI
              </motion.p>

              <motion.p variants={fade} className="hero-intro">
                I build software and explore practical applications of
                artificial intelligence. Currently a Senior Engineer – AI &
                Digitalization at Hero Future Energies.
              </motion.p>

              <motion.div variants={fade} className="hero-actions">
                <a
                  href="#projects"
                  onClick={(event) => navigateToSection(event, "#projects")}
                  className="button-primary"
                >
                  EXPLORE PROJECTS <ArrowUpRight size={17} />
                </a>
                <a href="/Resume.pdf" download className="button-secondary">
                  <Download size={15} /> DOWNLOAD CV
                </a>
              </motion.div>

              <motion.div variants={fade} className="hero-socials">
                <span className="micro-label">FIND ME</span>
                <a
                  href="https://github.com/nishusingh02"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/nishu-singh-438735216/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a href="mailto:emailnishus@gmail.com" aria-label="Email">
                  <Mail size={17} />
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.94, y: 14, filter: "blur(8px)" }
              }
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
              }
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="scene-top-label">
                <span>NEURAL STRUCTURE</span>
                <span>FIG. 01</span>
              </div>
              <div className="hero-scene-frame">
                <NeuralScene className="hero-neural-scene" />
                <span className="scene-crosshair scene-crosshair-tl" />
                <span className="scene-crosshair scene-crosshair-br" />
                <span className="scene-orbit-label">AI / 3D SYSTEM</span>
              </div>
              <div className="scene-bottom-label">
                <span>SOFTWARE × INTELLIGENCE</span>
                <span>SYS / 01</span>
              </div>
            </motion.div>
          </div>

          <a
            href="#about"
            onClick={(event) => navigateToSection(event, "#about")}
            className="scroll-cue"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </a>

          <div className="hero-coordinate" aria-hidden="true">
            DELHI / INDIA
          </div>
        </section>

        <div className="system-ribbon" aria-label="Areas of focus">
          <div className="system-ribbon-inner page-width">
            <span className="ribbon-label">CORE SYSTEMS</span>
            <span>SOFTWARE DEVELOPMENT</span>
            <i />
            <span>BACKEND ENGINEERING</span>
            <i />
            <span>GENERATIVE AI</span>
            <i />
            <span>DIGITALIZATION</span>
          </div>
        </div>

        <section id="about" className="section-block about-section">
          <div className="page-width">
            <SectionHeading number="01" label="PROFILE">
              Engineering for <span className="heading-accent">the digital shift.</span>
            </SectionHeading>

            <div className="about-grid">
              <motion.div
                className="about-copy"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fade}
              >
                <p className="about-lead">
                  Software Engineer working across software development, AI,
                  and digitalization.
                </p>
                <p>
                  I&apos;m an Electronics and Computer Engineering graduate from
                  Vellore Institute of Technology, currently working as a
                  Senior Engineer – AI & Digitalization at Hero Future
                  Energies.
                </p>
                <p>
                  My work involves contributing to enterprise application
                  development, improving application functionality, testing
                  software enhancements and supporting deployment activities.
                </p>
                <p>
                  I&apos;m particularly interested in backend engineering,
                  Generative AI, large language models and building practical
                  applications using modern technologies.
                </p>
              </motion.div>

              <div className="profile-console">
                <div className="console-heading">
                  <span>PROFILE / SIGNALS</span>
                  <span className="console-live">DATA / 04</span>
                </div>
                <div className="profile-signal-grid">
                  {[
                    ["8.82/10", "GRADUATION CGPA", true],
                    ["2025", "VIT GRADUATE", false],
                    ["AI / GENAI", "TECHNICAL INTEREST", false],
                    ["BACKEND", "DEVELOPMENT FOCUS", false],
                  ].map(([value, label, isVerifiedNumber]) => (
                    <div className="profile-signal" key={label as string}>
                      <span className={isVerifiedNumber ? "lime-text" : ""}>
                        {value}
                      </span>
                      <small>{label}</small>
                    </div>
                  ))}
                </div>
                <div className="console-coordinate">
                  <span>VIT CHENNAI</span>
                  <span>2021 — 2025</span>
                  <span className="console-cross">+</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="section-block experience-section section-ruled"
        >
          <div className="page-width">
            <SectionHeading number="02" label="EXPERIENCE">
              Professional <span className="heading-accent">trajectory.</span>
            </SectionHeading>

            <div className="experience-timeline">
              {experiences.map((job, index) => (
                <motion.article
                  key={job.company}
                  className="experience-row"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.18 }}
                  variants={fade}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="experience-meta">
                    <span className="experience-date">{job.duration}</span>
                    <span className="experience-location">{job.location}</span>
                  </div>
                  <div className="timeline-node">
                    <span className={job.current ? "node-current" : ""} />
                  </div>
                  <div className="experience-card hud-panel">
                    <div className="experience-card-head">
                      <div>
                        <p className="company-line">
                          <BriefcaseBusiness size={15} />
                          {job.company}
                        </p>
                        <h3>{job.position}</h3>
                      </div>
                      {job.current && (
                        <span className="current-tag">
                          <span /> CURRENT
                        </span>
                      )}
                    </div>
                    <ul className="experience-points">
                      {job.points.map((point) => (
                        <li key={point}>
                          <span aria-hidden="true">+</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
              <div className="timeline-rail" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section id="projects" className="section-block projects-section">
          <div className="page-width">
            <SectionHeading number="03" label="SELECTED WORK">
              Built with <span className="heading-accent">purpose.</span>
            </SectionHeading>

            <div className="project-grid">
              {projects.map((project, index) => (
                <motion.article
                  key={project.number}
                  className={`project-card hud-panel project-card-${project.kind}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.16 }}
                  variants={fade}
                  transition={{ delay: index * 0.1 }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -5,
                          rotateX: index === 0 ? 1 : -1,
                          rotateY: index === 0 ? -1 : 1,
                        }
                  }
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="project-card-top">
                    <span className="project-index">PROJECT / {project.number}</span>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <ProjectBlueprint kind={project.kind} />
                  <div className="project-card-body">
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-details">
                      {project.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    <div className="project-tech-list">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        VIEW GITHUB REPOSITORY <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  <span className="panel-corner panel-corner-tl" />
                  <span className="panel-corner panel-corner-br" />
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="section-block skills-section section-ruled"
        >
          <div className="page-width">
            <SectionHeading number="04" label="TECH STACK">
              Tools for <span className="heading-accent">building.</span>
            </SectionHeading>

            <div className="tech-marquee" aria-label="Core technologies">
              <div className="tech-marquee-track">
                {[...coreStack, ...coreStack].map((technology, index) => (
                  <span
                    className={`tech-chip ${index >= coreStack.length ? "tech-chip-duplicate" : ""}`}
                    key={`${technology}-${index}`}
                    aria-hidden={index >= coreStack.length ? true : undefined}
                  >
                    <b>{techGlyphs[technology]}</b>
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-grid">
              {skills.map((skill, index) => {
                const Icon = skill.icon;

                return (
                  <motion.article
                    key={skill.name}
                    className="skill-panel"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.18 }}
                    variants={fade}
                    transition={{ delay: index * 0.07 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  >
                    <div className="skill-panel-heading">
                      <Icon size={17} />
                      <h3>{skill.name}</h3>
                    </div>
                    <div className="skill-tags">
                      {skill.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-block credentials-section">
          <div className="page-width credentials-grid">
            <div className="certification-column">
              <SectionHeading number="05" label="CERTIFICATIONS">
                Continuous <span className="heading-accent">learning.</span>
              </SectionHeading>
              <div className="certification-list">
                {certifications.map((certification, index) => (
                  <motion.article
                    key={certification.name}
                    className="certification-row"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fade}
                    transition={{ delay: index * 0.08 }}
                  >
                    <Award size={18} />
                    <div>
                      <h3>{certification.name}</h3>
                      <p>{certification.organization}</p>
                      <span>{certification.detail}</span>
                    </div>
                    <span className="cert-index">0{index + 1}</span>
                  </motion.article>
                ))}
              </div>
            </div>

            <div className="education-column">
              <SectionHeading number="06" label="EDUCATION">
                Academic <span className="heading-accent">foundation.</span>
              </SectionHeading>
              <div className="education-list">
                <motion.article
                  className="education-row"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fade}
                >
                  <div className="education-icon">
                    <GraduationCap size={19} />
                  </div>
                  <div>
                    <p className="education-dates">2021 — 2025</p>
                    <h3>Vellore Institute of Technology</h3>
                    <p>B.Tech – Electronics and Computer Engineering</p>
                    <span>Chennai, India</span>
                    <b>CGPA: 8.82 / 10</b>
                  </div>
                </motion.article>
                <motion.article
                  className="education-row"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fade}
                  transition={{ delay: 0.1 }}
                >
                  <div className="education-icon education-icon-muted">
                    <GraduationCap size={19} />
                  </div>
                  <div>
                    <p className="education-dates">2019 — 2021</p>
                    <h3>St. Johns Academy</h3>
                    <p>Class XII – CBSE</p>
                    <span>Patna, India</span>
                    <b>Percentage: 87.6%</b>
                  </div>
                </motion.article>
              </div>
            </div>
          </div>
        </section>

        <section className="section-block leadership-section section-ruled">
          <div className="page-width">
            <SectionHeading number="07" label="BEYOND ENGINEERING">
              Leadership & <span className="heading-accent">involvement.</span>
            </SectionHeading>
            <div className="leadership-grid">
              <motion.article
                className="leadership-row"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fade}
              >
                <Users size={19} />
                <div>
                  <h3>Operations Head</h3>
                  <p className="leadership-org">Mathematics Club</p>
                  <p>
                    Managed events and team operations during 2022–23,
                    contributing to club activities and coordination.
                  </p>
                </div>
                <span>2022 / 23</span>
              </motion.article>
              <motion.article
                className="leadership-row"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fade}
                transition={{ delay: 0.1 }}
              >
                <Users size={19} />
                <div>
                  <h3>Community Involvement</h3>
                  <p className="leadership-org">IEEE WIE & Linux Club</p>
                  <p>
                    Active member of IEEE WIE and Linux Club; contributed to
                    technical events.
                  </p>
                </div>
                <span>COMMUNITY</span>
              </motion.article>
            </div>
          </div>
        </section>

        <section id="contact" className="section-block contact-section">
          <div className="page-width">
            <div className="contact-panel hud-panel">
              <div className="contact-copy">
                <p className="section-kicker">
                  <span>08</span>
                  <span className="section-kicker-line" />
                  OPEN CHANNEL
                </p>
                <h2>
                  LET&apos;S
                  <br />
                  <span>CONNECT</span>
                </h2>
                <p className="contact-intro">
                  Interested in software engineering, backend development,
                  Generative AI or innovative technology? Let&apos;s connect
                  and explore opportunities.
                </p>
                <a href="mailto:emailnishus@gmail.com" className="contact-cta">
                  START A CONVERSATION <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="contact-visual" aria-hidden="true">
                <NeuralScene className="contact-neural-scene" compact />
                <span className="contact-visual-label">NODE / CONTACT</span>
              </div>

              <div className="contact-links">
                <p className="contact-links-title">CONTACT CHANNELS</p>
                <a href="mailto:emailnishus@gmail.com" className="contact-link">
                  <span className="contact-link-icon">
                    <Mail size={17} />
                  </span>
                  <span>
                    <small>EMAIL</small>
                    emailnishus@gmail.com
                  </span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="https://github.com/nishusingh02"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-link-icon">
                    <FaGithub />
                  </span>
                  <span>
                    <small>GITHUB</small>
                    nishusingh02
                  </span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="https://www.linkedin.com/in/nishu-singh-438735216/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-link-icon">
                    <FaLinkedinIn />
                  </span>
                  <span>
                    <small>LINKEDIN</small>
                    Nishu Singh
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <span className="panel-corner panel-corner-tl" />
              <span className="panel-corner panel-corner-br" />
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <div className="page-width footer-inner">
            <a
              href="#top"
              onClick={(event) => navigateToSection(event, "#top")}
              className="footer-brand"
            >
              NS<span>.</span>
            </a>
            <p>© {year ?? ""} Nishu Singh</p>
            <p className="footer-signoff">DESIGNED / BUILT WITH INTENT</p>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
