import "../styles/process.css";

function Process() {
  return (
    <section className="process" id="process">
      <div className="process-container">
        {/* Section heading */}
        <div className="process-heading" data-reveal="fade">
          <span className="process-label">HOW I WORK</span>

          <h2>
            From idea to
            <span> implementation.</span>
          </h2>

          <p>
            A structured approach to building useful, reliable and user-friendly
            software solutions.
          </p>
        </div>

        {/* Process steps */}
        <div className="process-grid">
          {/* Step 1 */}
          <article className="process-card" data-reveal="up" data-reveal-delay="1">
            <span className="process-number">01</span>

            <div className="process-icon">
              <span>⌕</span>
            </div>

            <h3>Understand</h3>

            <p>
              I begin by understanding the problem, project requirements and the
              needs of the people who will use the application.
            </p>
          </article>

          {/* Step 2 */}
          <article className="process-card" data-reveal="up" data-reveal-delay="2">
            <span className="process-number">02</span>

            <div className="process-icon">
              <span>⌘</span>
            </div>

            <h3>Plan</h3>

            <p>
              I break the project into manageable tasks, consider the
              architecture and choose suitable technologies for the solution.
            </p>
          </article>

          {/* Step 3 */}
          <article className="process-card" data-reveal="up" data-reveal-delay="3">
            <span className="process-number">03</span>

            <div className="process-icon">
              <span>{"</>"}</span>
            </div>

            <h3>Develop</h3>

            <p>
              I build the application, implement its features and connect the
              different parts of the system through clean, maintainable code.
            </p>
          </article>

          {/* Step 4 */}
          <article className="process-card" data-reveal="up" data-reveal-delay="4">
            <span className="process-number">04</span>

            <div className="process-icon">
              <span>✓</span>
            </div>

            <h3>Test & Improve</h3>

            <p>
              I test the application, identify issues, improve functionality and
              refine the user experience.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Process;
