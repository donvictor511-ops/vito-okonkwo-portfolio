import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-content" data-reveal="slide-left">
          <span className="contact-label">GET IN TOUCH</span>

          <h2>
            Have a project in
            <span> mind?</span>
          </h2>

          <p className="contact-description">
            I'm always open to discussing new projects, creative ideas and
            opportunities to bring your vision to life. Let's work together to
            build something meaningful.
          </p>

          <div className="contact-actions">
            <a
              href="https://wa.me/2347071520394"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-whatsapp"
            >
              Let's Talk on WhatsApp
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=donvictor511%40gmail.com&su=Portfolio%20Inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-email"
            >
              Send Me an Email
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="contact-side" data-reveal="slide-right">
          <div className="contact-side-icon">
            <span>✉</span>
          </div>

          <h3>Let's create something great.</h3>

          <p>
            Have an idea, a project or an opportunity? I'd love to hear from
            you.
          </p>

          <span className="contact-availability">
            Available for opportunities
          </span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
