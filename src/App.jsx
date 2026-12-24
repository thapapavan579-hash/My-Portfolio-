import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import About from "./About.jsx";

function App() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo">
          PAVAN<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </header>

      <main>
        <section id="home" className="hero">
          <p className="hero-label">✦ HELLO, WELCOME TO MY PORTFOLIO</p>

          <h1>
            CREATIVE
            <br />
            <span>DEVELOPER.</span>
          </h1>

          <p className="hero-description">
            Hi, I'm Pavan Thapa Magar. An aspiring Frontend Developer passionate
            about building modern and responsive web experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>

            <a href="#about" className="secondary-button">
              About Me
            </a>
          </div>

          <div className="hero-footer">
            <span>POKHARA, NEPAL</span>
            <span>FRONTEND DEVELOPER</span>
            <span>© 2026</span>
          </div>
        </section>

        <About />

        <section id="skills" className="placeholder-section">
          MY SKILLS — COMING NEXT
        </section>

        <section id="projects" className="placeholder-section">
          MY PROJECTS — COMING NEXT
        </section>

        <section id="contact" className="placeholder-section">
          CONTACT — COMING NEXT
        </section>
      </main>
    </div>
  );
}

export default App;
