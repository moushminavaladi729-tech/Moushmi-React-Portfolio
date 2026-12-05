import React, { useEffect, useState } from "react";
import { Routes, Route, NavLink, useLocation } from "react-router-dom";

const projects = [
  {
    title: "CareBridge AI",
    description:
      "An AI-powered elderly care and medication management platform.",
    tech: "React • AI • Healthcare",
    link: "https://github.com/moushminavaladi729-tech/CareBridge-AI",
  },
  {
    title: "Forest Encroachment AI",
    description:
      "An AI-based system for detecting illegal forest encroachment.",
    tech: "Python • AI • Computer Vision",
    link: "https://github.com/moushminavaladi729-tech/Forest_Encroachment_AI",
  },
  {
    title: "React Portfolio",
    description:
      "A personal portfolio website built using React.",
    tech: "React • JavaScript • CSS",
    link: "https://github.com/moushminavaladi729-tech",
  },
  {
    title: "Python Notes App",
    description:
      "A simple application to create and manage personal notes.",
    tech: "Python • Flask • HTML • CSS",
    link: "https://github.com/moushminavaladi729-tech",
  },
  {
    title: "Profile Card",
    description:
      "A responsive personal profile card using Flask.",
    tech: "Python • Flask • HTML • CSS",
    link: "https://github.com/moushminavaladi729-tech",
  },
  {
    title: "Daily Inspiration",
    description:
      "An application that displays motivational quotes.",
    tech: "Python • Flask • API",
    link: "https://github.com/moushminavaladi729-tech",
  },
  {
    title: "Availability Tracker",
    description:
      "A dashboard to manage user availability status.",
    tech: "Python • Flask • Database",
    link: "https://github.com/moushminavaladi729-tech",
  },
];

const skills = [
  "Java",
  "Python",
  "JavaScript",
  "React",
  "HTML",
  "CSS",
  "Flask",
  "Git & GitHub",
];

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="welcome">HELLO, WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Moushmi</span>
        </h1>

        <h2>Electronics and Communication Engineering Student</h2>

        <p className="hero-description">
          I am passionate about technology, programming and
          building creative projects. I enjoy learning new
          skills and turning ideas into reality.
        </p>

        <div className="buttons">
          <NavLink to="/projects" className="btn">
            View My Projects
          </NavLink>

          <NavLink to="/contact" className="btn secondary">
            Contact Me
          </NavLink>
          <a href="/resume.pdf" className="btn" download>
            Download Resume ↓
          </a>
        </div>
      </div>

     <div className="profile-circle">
  <img
    src="/profile.jpg"
    alt="Moushmi"
    className="profile-photo"
  />
</div>
    </section>
  );
}

function About() {
  return (
    <section className="page">
      <p className="welcome">GET TO KNOW ME</p>

      <h1>About Me</h1>

      <div className="about-card">
        <h2>Hello! I'm Moushmi Navaladi 👋</h2>

        <p>
          I am an Electronics and Communication Engineering
          student with a strong interest in software development
          and emerging technologies.
        </p>

        <p>
          I enjoy working on real-world projects, exploring
          new technologies and improving my programming skills.
        </p>

        <p>
          My goal is to become a skilled technology professional
          and create meaningful solutions through innovation.
        </p>

        <h2>Education</h2>
        <p><strong>V.S.B. Engineering College, Karur</strong></p>
        <p>B.E. Electronics and Communication Engineering — 2nd Year</p>

        <h2>Career Objective</h2>
        <p>
          To strengthen my technical and problem-solving skills, gain practical
          experience through projects, and contribute to innovative solutions
          in the fields of technology and software development.
        </p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="page">
      <p className="welcome">WHAT I KNOW</p>

      <h1>My Skills</h1>

      <p className="section-description">
        Technologies and tools I have been learning and working with.
      </p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <span>✦</span>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <div className="project-card">
      <div className="project-number">PROJECT {String(index + 1).padStart(2, "0")}</div>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <div className="tech">{project.tech}</div>
      <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
        View Project ↗
      </a>
    </div>
  );
}

function Projects() {
  return (
    <section className="page">
      <p className="welcome">MY RECENT WORK</p>

      <h1>My Projects</h1>

      <p className="section-description">
        Some projects that showcase my learning and creativity.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setSuccess("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email)) {
      setSuccess("Please enter a valid email address.");
      return;
    }

    setSuccess("Thank you! Your message has been submitted.");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <section className="page">
      <p className="welcome">LET'S CONNECT</p>

      <h1>Contact Me</h1>

      <p className="section-description">
        Have a question or an opportunity? Feel free to reach out!
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Your Name</label>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={form.name}
          onChange={handleChange}
        />

        <label>Email Address</label>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
        />

        <label>Your Message</label>

        <textarea
          name="message"
          placeholder="Write your message..."
          rows="5"
          value={form.message}
          onChange={handleChange}
        />

        <button type="submit" className="btn">
          Send Message
        </button>

        {success && <p className="success-message">{success}</p>}
      </form>

      <div className="social-links">
        <a href="mailto:moushminavaladi729@gmail.com">Email: moushminavaladi729@gmail.com</a>
        <a href="https://www.linkedin.com/in/moushmi-navaladi-2a907a3b2/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href="https://github.com/moushminavaladi729-tech" target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
    </section>
  );
}

function App() {
  const [dark, setDark] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();

  // Scroll to the top whenever the user changes pages.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  // Show the scroll-to-top button after the page is scrolled down.
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={dark ? "app dark" : "app light"}>
      <header className="navbar">
        <NavLink to="/" className="logo">
          Moushmi<span>.</span>
        </NavLink>

        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/skills">Skills</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <button
          className="theme-button"
          onClick={() => setDark(!dark)}
          aria-label="Toggle theme"
        >
          {dark ? "☀️" : "🌙"}
        </button>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {showScrollTop && (
        <button
          className="scroll-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}

      <footer>
        <p>© 2026 Moushmi Navaladi. All Rights Reserved.</p>
        <p>Designed and Built with React ❤️</p>
      </footer>

      <style>{`

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app {
          min-height: 100vh;
          font-family: 'Segoe UI', sans-serif;
          transition: 0.3s;
        }

        .light {
          background: #f8f7ff;
          color: #1e1b35;
        }

        .dark {
          background: #151326;
          color: #ffffff;
        }

        .navbar {
          min-height: 75px;
          padding: 15px 7%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
          border-bottom: 1px solid rgba(150,150,150,0.2);
        }

        .logo {
          font-size: 27px;
          font-weight: bold;
          text-decoration: none;
          color: inherit;
        }

        .logo span {
          color: #9b5cff;
        }

        nav {
          display: flex;
          gap: 25px;
          flex-wrap: wrap;
        }

        nav a {
          text-decoration: none;
          color: inherit;
          font-weight: 500;
          transition: 0.3s;
        }

        nav a:hover,
        nav a.active {
          color: #9b5cff;
        }

        .theme-button {
          border: none;
          background: #eee8ff;
          padding: 10px 13px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 18px;
        }

        .hero {
          min-height: 75vh;
          padding: 70px 10%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
        }

        .hero-content {
          max-width: 650px;
        }

        .welcome {
          color: #9b5cff;
          font-weight: bold;
          letter-spacing: 2px;
          font-size: 13px;
          margin-bottom: 18px;
        }

        .hero h1 {
          font-size: clamp(38px, 6vw, 65px);
          margin-bottom: 15px;
        }

        .hero h1 span {
          color: #9b5cff;
        }

        .hero h2 {
          font-size: 22px;
          margin-bottom: 20px;
        }

        .hero-description {
          font-size: 17px;
          line-height: 1.8;
          opacity: 0.8;
          max-width: 550px;
        }

        .buttons {
          display: flex;
          gap: 15px;
          margin-top: 30px;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-block;
          border: none;
          background: #9255ed;
          color: white;
          padding: 13px 23px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        .btn:hover {
          background: #7535d2;
          transform: translateY(-3px);
        }

        .btn.secondary {
          background: transparent;
          color: inherit;
          border: 2px solid #9255ed;
        }

        .profile-circle {
          width: 260px;
          height: 260px;
          min-width: 260px;
          border-radius: 50%;
          background: linear-gradient(135deg, #9255ed, #d6a5ff);
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 15px 45px rgba(146,85,237,0.25);
        }

        .profile-inner {
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: #f8f7ff;
          color: #9255ed;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 100px;
          font-weight: bold;
        }

        .page {
          min-height: 75vh;
          padding: 65px 10%;
        }

        .page h1 {
          font-size: 42px;
          margin-bottom: 15px;
        }

        .section-description {
          opacity: 0.75;
          line-height: 1.7;
          margin-bottom: 30px;
        }

        .about-card {
          max-width: 800px;
          padding: 30px;
          margin-top: 25px;
          border-radius: 15px;
          background: rgba(150,120,220,0.09);
          line-height: 1.9;
        }

        .about-card h2 {
          margin-bottom: 20px;
          color: #a16aff;
        }

        .about-card p {
          margin-bottom: 15px;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 20px;
          margin-top: 30px;
        }

        .skill-card {
          padding: 25px;
          border-radius: 12px;
          background: rgba(150,120,220,0.1);
          text-align: center;
          font-size: 18px;
          font-weight: bold;
          transition: 0.3s;
        }

        .skill-card:hover {
          transform: translateY(-5px);
          background: rgba(150,120,220,0.2);
        }

        .skill-card span {
          display: block;
          color: #a16aff;
          font-size: 25px;
          margin-bottom: 10px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
          margin-top: 30px;
        }

        .project-card {
          padding: 25px;
          border-radius: 15px;
          background: rgba(150,120,220,0.1);
          border: 1px solid rgba(150,120,220,0.15);
          transition: 0.3s;
        }

        .project-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 10px 25px rgba(100,60,160,0.12);
        }

        .project-number {
          color: #a16aff;
          font-size: 12px;
          font-weight: bold;
          letter-spacing: 2px;
          margin-bottom: 15px;
        }

        .project-card h2 {
          font-size: 21px;
          margin-bottom: 12px;
        }

        .project-card p {
          line-height: 1.7;
          opacity: 0.8;
          margin-bottom: 15px;
        }

        .tech {
          color: #a16aff;
          font-size: 13px;
          margin-bottom: 20px;
        }

        .project-link {
          color: #a16aff;
          text-decoration: none;
          font-weight: bold;
        }

        .project-link:hover {
          text-decoration: underline;
        }

        .contact-form {
          max-width: 600px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 30px;
          border-radius: 15px;
          background: rgba(150,120,220,0.1);
        }

        .contact-form label {
          font-weight: bold;
          margin-top: 8px;
        }

        .contact-form input,
        .contact-form textarea {
          width: 100%;
          padding: 14px;
          border: 1px solid #c8b5e8;
          border-radius: 8px;
          outline: none;
          font-size: 15px;
          font-family: inherit;
          background: rgba(255,255,255,0.9);
          color: #222;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border-color: #9255ed;
        }

        .contact-form textarea {
          resize: vertical;
        }

        .contact-form .btn {
          margin-top: 10px;
        }

        .success-message {
          color: #21a36b;
          font-weight: bold;
          margin-top: 10px;
        }

        .social-links {
          margin-top: 25px;
        }

        .social-links a {
          color: #a16aff;
          text-decoration: none;
          font-weight: bold;
        }

        footer {
          padding: 25px;
          text-align: center;
          border-top: 1px solid rgba(150,150,150,0.2);
          line-height: 1.8;
          font-size: 14px;
          opacity: 0.8;
        }

        @media(max-width: 800px) {
          .hero {
            flex-direction: column-reverse;
            text-align: center;
            padding: 50px 7%;
          }

          .hero-description {
            margin: auto;
          }

          .buttons {
            justify-content: center;
          }

          .profile-circle {
            width: 210px;
            height: 210px;
            min-width: 210px;
          }

          .profile-inner {
            width: 175px;
            height: 175px;
            font-size: 75px;
          }

          .navbar {
            justify-content: center;
          }

          nav {
            justify-content: center;
            gap: 15px;
          }

          .page {
            padding: 45px 7%;
          }
        }

        @media(max-width: 450px) {
          nav {
            gap: 12px;
            font-size: 14px;
          }

          .page h1 {
            font-size: 34px;
          }

          .contact-form {
            padding: 20px;
          }
        }

      
      .profile-circle {
  width: 280px;
  height: 280px;
  border-radius: 50%;
  overflow: hidden;
  margin: auto;
  border: 5px solid #a855f7;
  box-shadow: 0 0 30px rgba(168, 85, 247, 0.3);
}

 .profile-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

        .social-links {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
        }

        .scroll-top {
          position: fixed;
          right: 24px;
          bottom: 24px;
          width: 46px;
          height: 46px;
          border: none;
          border-radius: 50%;
          background: #9255ed;
          color: white;
          font-size: 25px;
          cursor: pointer;
          box-shadow: 0 5px 18px rgba(0,0,0,0.2);
          z-index: 1000;
        }
  `}
      </style>
    </div>
  );
}

export default App;