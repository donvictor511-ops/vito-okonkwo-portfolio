import "../styles/Services.css";

function Services() {
  return (
    <section className="services" id="services">
      <div className="services-container">
        {/* Section heading */}
        <div className="services-heading" data-reveal="fade">
          <span className="services-label">WHAT I DO</span>

          <h2>
            Turning ideas into
            <span> working solutions.</span>
          </h2>

          <p>
            I develop reliable digital solutions by combining modern
            technologies, thoughtful engineering and practical problem-solving.
          </p>
        </div>

        {/* Service cards */}
        <div className="services-grid">
          <article className="service-card" data-reveal="zoom" data-reveal-delay="1">
            <span className="service-number">01</span>

            <div className="service-icon">{"</>"}</div>

            <h3>Frontend Development</h3>

            <p>
              Creating responsive, accessible and interactive user interfaces
              that provide a smooth experience across different devices.
            </p>

            <span className="service-tags">React · TypeScript · CSS</span>
          </article>

          <article className="service-card" data-reveal="zoom" data-reveal-delay="2">
            <span className="service-number">02</span>

            <div className="service-icon">{"{ }"}</div>

            <h3>Backend Development</h3>

            <p>
              Building server-side functionality, application logic and
              structured systems that power modern web applications.
            </p>

            <span className="service-tags">
              <span className="service-tags">
                React · Next.js · TypeScript · CSS
              </span>
            </span>
          </article>

          <article className="service-card" data-reveal="zoom" data-reveal-delay="3">
            <span className="service-number">03</span>

            <div className="service-icon">↔</div>

            <h3>Full-Stack Development</h3>

            <p>
              Connecting frontend interfaces with backend services to develop
              complete, functional web applications.
            </p>

            <span className="service-tags">
              <span className="service-tags">
                React · Next.js · Node.js · PostgreSQL . Docker
              </span>
            </span>
          </article>

          <article className="service-card" data-reveal="zoom" data-reveal-delay="4">
            <span className="service-number">04</span>

            <div className="service-icon">⌘</div>

            <h3>API & Database Integration</h3>

            <p>
              Connecting applications to APIs and databases to support data
              exchange, storage and application functionality.
            </p>

            <span className="service-tags">
              REST APIs · PostgreSQL · Prisma
            </span>
          </article>

          <article className="service-card" data-reveal="zoom" data-reveal-delay="1">
            <span className="service-number">05</span>

            <div className="service-icon" aria-hidden="true">▣</div>

            <h3>Mobile App Development</h3>

            <p>
              Building user-friendly mobile applications with clear interfaces
              and reliable features for everyday use.
            </p>

            <span className="service-tags">Mobile apps · App interfaces</span>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Services;
