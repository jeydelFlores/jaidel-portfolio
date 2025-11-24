import React, { useState } from "react";
import { FaHeart, FaGithub, FaLinkedin, FaEnvelopeOpenText } from "react-icons/fa";
import "./index.css";

export default function App() {
  const [section, setSection] = useState("home");

  return (
    <div>
      <header className="header">
        <div className="logo" aria-hidden="true" />
        <div className="brand">
          <span className="name">Jaidel Flores</span>
          <span className="role">BSCS — 3rd Year • Portfolio</span>
        </div>
        <nav className="nav" aria-label="Primary">
          <button onClick={() => setSection("home")}>Home</button>
          <button onClick={() => setSection("projects")}>Projects</button>
          <button onClick={() => setSection("about")}>About</button>
          <button onClick={() => setSection("contact")}>Contact</button>
        </nav>
      </header>

      <main className="container">
        {section === "home" && <Hero />}
        {section === "projects" && <Projects />}
        {section === "about" && <About />}
        {section === "contact" && <Contact />}
      </main>

      <footer className="footer">
        <span>Made with <FaHeart color="#ff69b4" /> by Jaidel • 2025</span>
        <div className="social">
          <a href="https://github.com/jeydelFlores" target="_blank" rel="noreferrer">
            <FaGithub /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/your-username" target="_blank" rel="noreferrer">
            <FaLinkedin /> LinkedIn
          </a>
          <a href="binibiningjaidelacruz@gmail.com">
            <FaEnvelopeOpenText /> Email
          </a>
        </div>
      </footer>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="card intro">
        <span className="badge">BSCS • 3rd Year • Santa Rosa</span>
        <h1 className="h1">Hi, I’m Jaidel. I design with heart and build with clarity.</h1>
        <p className="p">
          I’m a student developer who loves pastel palettes, graceful motion, and clean, teachable code.
          My projects focus on accessibility, empathy, and modular structure—because beautiful things should be usable.
        </p>
        <div className="cta-row">
          <button className="cta" onClick={() => window.scrollTo({ top: 9999, behavior: "smooth" })}>
            View my work
          </button>
          <a className="cta secondary" href="#contact">Let’s connect</a>
        </div>
      </div>

      <div className="card visual" aria-hidden="true">
        <div className="blob" />
        <div className="frame">
          Upload a photo or illustration here—your vibe, your story.
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const items = [
    {
      title: "Petal Notes",
      desc: "A pastel note‑taking web app with keyboard shortcuts and tag filtering.",
    },
    {
      title: "Gentle Grid",
      desc: "Responsive CSS utility patterns for fast layout prototyping.",
    },
    {
      title: "Kind Forms",
      desc: "Accessible forms with error states that feel supportive, not stressful.",
    },
  ];

  return (
    <section className="section card">
      <h2 className="section-title">Selected projects</h2>
      <div className="grid">
        {items.map((it) => (
          <div key={it.title} className="tile">
            <h4>{it.title}</h4>
            <p>{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section card">
      <h2 className="section-title">About Jaidel</h2>
      <p className="p">
        Third‑year BSCS student. I believe in authentic, human‑centered design and code you can read without a headache.
        I enjoy turning messy ideas into gentle interfaces with clear structure and tiny, thoughtful details.
      </p>
      <p className="p">
        Tech I’m learning: React, CSS architecture, component patterns, and deployment. Goals: ship helpful things, keep them kind.
      </p>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section card">
      <h2 className="section-title">Let’s collaborate</h2>
      <p className="p">
        Whether you’re building a class project or a small tool, I’d love to help make it feel welcoming and well‑documented.
        Reach me via email, GitHub, or LinkedIn—links in the footer.
      </p>
    </section>
  );
}
