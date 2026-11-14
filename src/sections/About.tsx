import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Section introduction */}
        <div className="about-heading">
          <span className="about-label">GET TO KNOW ME</span>

          <h2>
            Building ideas into
            <span> digital solutions.</span>
          </h2>
        </div>

        {/* About content */}
        <div className="about-content">
          <div className="about-text">
            <h3>
              I build modern software experiences that solve real-world
              problems.
            </h3>

            <p>
              I'm a software developer passionate about building functional,
              accessible and user-friendly digital experiences.
            </p>

            <p>
              I enjoy working across the development process, from creating
              responsive user interfaces to developing backend systems and
              connecting applications to databases and APIs.
            </p>

            <a href="#contact" className="about-link">
              Let's build something <span>→</span>
            </a>
          </div>

          {/* Areas of expertise */}
          <div className="about-highlights">
            <div className="about-highlight">
              <span>01</span>
              <h4>Frontend Development</h4>
              <p>
                Building responsive and interactive interfaces with modern
                frontend technologies.
              </p>
            </div>

            <div className="about-highlight">
              <span>02</span>
              <h4>Backend Development</h4>
              <p>
                Developing application logic, server-side functionality and
                secure systems.
              </p>
            </div>

            <div className="about-highlight">
              <span>03</span>
              <h4>Full-Stack Development</h4>
              <p>
                Connecting frontend and backend systems to build complete
                applications.
              </p>
            </div>

            <div className="about-highlight">
              <span>04</span>
              <h4>API & Database Integration</h4>
              <p>
                Working with APIs and databases to manage application data and
                communication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
