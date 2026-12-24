
import "./Home.css";

function Home() {
  return (
    <section id="home" className="hero">
      <p className="hero-label">
        ✦ HELLO, WELCOME TO MY PORTFOLIO
      </p>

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
  );
}

export default Home;
