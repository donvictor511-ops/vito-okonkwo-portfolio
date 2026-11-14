import "../styles/Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              VITO<span>.</span>
            </a>

            <p>
              Building meaningful digital experiences through design, creativity
              and technology.
            </p>
          </div>

          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <div className="footer-nav-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#process">Process</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div className="footer-socials">
            <h3>Connect With Me</h3>

            <div className="footer-social-links">
              <a
                href="https://github.com/donvictor511-ops"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <span>↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/okonkwo-vito-901a6a442"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span>↗</span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61595724336997"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Vito Okonkwo. All rights reserved.</p>

          <a href="#home" className="back-to-top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
