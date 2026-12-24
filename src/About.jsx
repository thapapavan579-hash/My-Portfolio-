
import './About.css';

function About() {
  return (
    <section id="about" className="about-section">

      <div className="about-heading">
        <p className="section-label">✦ GET TO KNOW ME</p>
        <h2>About <span>Me.</span></h2>
      </div>

      <div className="about-container">

        {/* Left Side - About Information */}
        <div className="about-content">

          <h3>
            I'm Pavan Thapa Magar,
            <span> an aspiring Frontend Developer.</span>
          </h3>

          <p>
            I'm a third-year IT student at Informatics
            College Pokhara, passionate about creating
            modern, responsive, and user-friendly
            websites.
          </p>

          <p>
            I enjoy exploring new technologies, learning
            how web applications work, and turning ideas
            into interactive digital experiences.
          </p>

          <p>
            Outside of coding, I enjoy listening to music
            and drawing, which help me explore my
            creativity and find inspiration.
          </p>

          <div className="about-details">

            <div>
              <span>LOCATION</span>
              <h4>Pokhara, Nepal</h4>
            </div>

            <div>
              <span>EDUCATION</span>
              <h4>Information Technology</h4>
            </div>

            <div>
              <span>CAREER GOAL</span>
              <h4>Frontend Developer</h4>
            </div>

          </div>

          <a
            href="mailto:thapapavan579@gmail.com"
            className="about-button"
          >
            Let's Connect ↗
          </a>

        </div>

        {/* Right Side - Profile Card */}
        <div className="about-visual">

          <div className="profile-card">

            <div className="profile-top">
              <span>WHO AM I?</span>
              <span className="profile-dot">●</span>
            </div>

            <div className="profile-initials">
              PT
            </div>

            <h3>Pavan Thapa Magar</h3>
            <p>IT Student & Aspiring Developer</p>

            <div className="profile-divider"></div>

            <div className="profile-bottom">
              <span>BASED IN</span>
              <strong>NEPAL 🇳🇵</strong>
            </div>

          </div>

          <div className="about-decoration">
            <span>CREATIVE</span>
            <span>✦</span>
            <span>CURIOUS</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
