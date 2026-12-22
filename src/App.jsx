import { useState } from "react";


const portfolio = {
  name: "Yasasri Sai",
  role: "Student",
  tagline: "I build clean, responsive and user-friendly web experiences at beginner level.",
  location: "India",
  email: "kunchalayasasri@gmail.com.com",
  github: "https://github.com/kunchalayasasri-dotcom",
  linkedin: "https://www.linkedin.com/in/yasasri-kunchala-608442384/",
  about:
    "Hello! I'm Yasasri Sai, a Second year College student Currently learning and very much enthusiatic to build and experience more.",
  skills: [
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "C",
    "OOPS Through Java ",
  ],
  projects: [
    {
      title: "College Managment System ",
      description:
        "A college Managment System Helps Faculty to co-ordinate with students, Keep track of their Attendance and look at their Overall Performance.",
      tech: ["Java","SQL"],
    },
    {
      title: "Drowsiness Detection System",
      description:
        "An Application Built in order to avoid accidengts due to drowsiness it helps in sensing if a person is feeling drowsy and and alarms them. If the maximum alarm count is reached it gives us Beep Sound to take a side and wash up.",
      tech: ["Python","CV"],
    },
    {
      title: "Portfolio",
      description:
        "An Application To showcase my work",
      tech: ["React", "HTML", "CSS"],
    },
  ],
  experience: [
    {
      title: "Student",
      organisation: "Personal Projects",
      period: "2025 — Present",
      description:
        "Currently pursuing Graduation and exploring works.",
    },
    {
      title: "BTech. CSE_AIML",
      organisation: "Sreeenidhi University",
      period: "2025 — 2029",
      description: "I'm Pursuing My Bachelor's At Sreenidhi University.",
    },
  ],
};

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="app">
      <header className="header">
        <a className="logo" href="#home">
          {portfolio.name}
          <span>.</span>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <p className="eyebrow">Hello, my name is</p>
          <h1>{portfolio.name}</h1>
          <h2>{portfolio.role}</h2>
          <p className="hero-text">{portfolio.tagline}</p>

          <div className="hero-actions">
            <a className="button primary" href="#projects">
              View my work
            </a>
            <a className="button secondary" href="#contact">
              Contact me
            </a>
          </div>

          <div className="socials">
            <a href={portfolio.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${portfolio.email}`}>Email</a>
          </div>
        </section>

        <section className="section" id="about">
          <p className="section-label">01. About</p>
          <h3>About me</h3>
          <p className="section-text">{portfolio.about}</p>
          <p className="section-text">📍 Based in {portfolio.location}</p>
        </section>

        <section className="section" id="skills">
          <p className="section-label">02. Skills</p>
          <h3>What I work with</h3>
          <div className="skills-grid">
            {portfolio.skills.map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <p className="section-label">03. Projects</p>
          <h3>Things I've built</h3>
          <div className="projects-grid">
            {portfolio.projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live demo ↗
                  </a>
                  <a href={project.code} target="_blank" rel="noreferrer">
                    Source code ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <p className="section-label">04. Journey</p>
          <h3>Experience & education</h3>
          <div className="timeline">
            {portfolio.experience.map((item) => (
              <article className="timeline-item" key={`${item.title}-${item.period}`}>
                <p className="period">{item.period}</p>
                <h4>{item.title}</h4>
                <p className="organisation">{item.organisation}</p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <p className="section-label">05. Contact</p>
          <h3>Let's work together</h3>
          <p className="section-text">
            Have a project in mind or just want to say hello? Send me a message.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
            />
            <textarea
              placeholder="Your message"
              rows="5"
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              required
            />
            <button className="button primary" type="submit">
              Send message
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {portfolio.name}. Built with React & Vite.
        </p>
      </footer>
    </div>
  );
}
