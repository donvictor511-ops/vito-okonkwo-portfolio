import { useEffect, useState } from "react";
import { testimonials } from "../data/testimonials";
import "../styles/About.css";

function About() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  function showTestimonial(index: number) {
    setActiveTestimonial(
      (index + testimonials.length) % testimonials.length,
    );
  }

  const testimonial = testimonials[activeTestimonial];

  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Section introduction */}
        <div className="about-heading" data-reveal="fade">
          <span className="about-label">GET TO KNOW ME</span>

          <h2>
            A little
            <span> about me.</span>
          </h2>
        </div>

        {/* About content */}
        <div className="about-content">
          <div className="about-text" data-reveal="slide-left">
            <h3>
              I’m Vito, a software developer who enjoys making technology
              useful, clear, and easy to work with.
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

        </div>

        <section
          className="testimonial-slider"
          data-reveal="zoom"
          aria-label="Client testimonials"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
        >
          <div className="testimonial-heading">
            <span className="about-label">KIND WORDS</span>
            <h3>What clients say.</h3>
          </div>

          <div className="testimonial-card" aria-live="off">
            <div className="testimonial-quote-mark" aria-hidden="true">“</div>
            <div className="testimonial-content" key={testimonial.id}>
              <div
                className="testimonial-rating"
                aria-label={`${testimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <span
                    key={index}
                    className={index < testimonial.rating ? "is-filled" : ""}
                    aria-hidden="true"
                  >
                    ★
                  </span>
                ))}
              </div>
              <blockquote>{testimonial.text}</blockquote>
              <div className="testimonial-author">
                <span className="testimonial-avatar" aria-hidden="true">
                  {testimonial.name.charAt(0)}
                </span>
                <span>
                  <strong>{testimonial.name}</strong>
                  <small>{testimonial.role}</small>
                </span>
              </div>
            </div>

            <div className="testimonial-controls">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => showTestimonial(activeTestimonial - 1)}
              >
                ←
              </button>
              <span>
                {String(activeTestimonial + 1).padStart(2, "0")}
                <span className="testimonial-count-divider"> / </span>
                {String(testimonials.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => showTestimonial(activeTestimonial + 1)}
              >
                →
              </button>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

export default About;
