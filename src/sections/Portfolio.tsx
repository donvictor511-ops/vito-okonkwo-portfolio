import "../styles/Portfolio.css";

function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-container">
        {/* Section heading */}
        <div className="portfolio-heading">
          <span className="portfolio-label">MY WORK</span>

          <h2>
            Projects that turn
            <span> ideas into reality.</span>
          </h2>

          <p>
            A selection of software projects I've been building, exploring and
            learning from.
          </p>
        </div>

        {/* Project cards */}
        <div className="portfolio-grid">
          {/* SkillBridge */}
          <article className="project-card">
            <div className="project-preview screenshot-preview">
              <img
                src="/images/skillbridge.png"
                alt="SkillBridge application interface"
                className="project-image"
                loading="lazy"
                decoding="async"
              />

              <span className="project-category">FULL-STACK DEVELOPMENT</span>
            </div>

            <div className="project-details">
              <div className="project-title-row">
                <h3>SkillBridge</h3>
                <span className="project-status completed">Live</span>
              </div>

              <p>
                A platform designed to connect clients with professionals,
                helping users discover skills and access services.
              </p>

              <div className="project-technologies">
                <span>React</span>
                <span>TypeScript</span>
                <span>Node.js</span>
                <span>PostgreSQL</span>
                <span>Prisma</span>
              </div>

              <div className="project-actions">
                <a
                  href="https://skillbridge-three-omega.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Live Project
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://github.com/donvictor511-ops/skillbridge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link project-source-link"
                >
                  View Source
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>

          {/* MediCare */}
          <article className="project-card">
            <div className="project-preview screenshot-preview">
              <img
                src="/images/medicare.png"
                alt="MediCare healthcare application homepage"
                className="project-image"
                loading="lazy"
                decoding="async"
              />

              <span className="project-category">HEALTHCARE APPLICATION</span>
            </div>

            <div className="project-details">
              <div className="project-title-row">
                <h3>MediCare</h3>
                <span className="project-status completed">Completed</span>
              </div>

              <p>
                A healthcare application focused on helping users access useful
                healthcare information and digital care services.
              </p>

              <div className="project-technologies">
                <span>React</span>
                <span>TypeScript</span>
                <span>Node.js</span>
                <span>PostgreSQL</span>
              </div>

              <div className="project-actions">
                <a
                  href="https://medicare-omega-self.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Live Project
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>

          {/* ShopEase */}
          <article className="project-card">
            <div className="project-preview screenshot-preview">
              <img
                src="/images/shopease.png"
                alt="ShopEase e-commerce application showing products and shopping cart"
                className="project-image"
                loading="lazy"
                decoding="async"
              />

              <span className="project-category">E-COMMERCE APPLICATION</span>
            </div>

            <div className="project-details">
              <div className="project-title-row">
                <h3>ShopEase</h3>
                <span className="project-status">In Development</span>
              </div>

              <p>
                An e-commerce application for browsing products, managing
                product listings and interacting with shopping cart
                functionality through API integration.
              </p>

              <div className="project-technologies">
                <span>React</span>
                <span>TypeScript</span>
                <span>Vite</span>
                <span>REST API</span>
              </div>

              <div className="project-actions">
                <a
                  href="https://shop-ease-frontend.up.railway.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Progress
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>

          {/* Let's Build Something Together */}
          <article className="project-cta-card">
            <div className="project-cta-content">
              <div className="project-cta-icon">
                <span>✳</span>
              </div>

              <span className="project-cta-label">HAVE AN IDEA?</span>

              <h3>
                Your idea could be my next
                <span> project.</span>
              </h3>

              <p>
                I'm always open to new challenges, collaborations and exciting
                ideas. Let's create something meaningful together.
              </p>

              <a href="#contact" className="project-cta-link">
                Let's work together
                <span aria-hidden="true">↗</span>
              </a>

              <span className="project-cta-decoration" aria-hidden="true">
                +
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
