import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Home from "./Home.jsx";
import About from "./About.jsx";

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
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

      {/* MAIN CONTENT */}
      <main>
        <Home />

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
