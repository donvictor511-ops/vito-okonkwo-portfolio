import { useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="navbar">
      <nav className="navbar-container" aria-label="Main navigation">
        {/* Brand */}
        <a href="#" className="navbar-logo" onClick={closeMenu}>
          Vc
        </a>

        {/* Mobile menu button */}
        <button
          className="menu-toggle"
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="navbar-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation menu */}
        <div
          id="navbar-menu"
          className={`navbar-menu ${isMenuOpen ? "is-open" : ""}`}
        >
          <ul className="navbar-links">
            <li>
              <a href="#" onClick={closeMenu}>
                Home
              </a>
            </li>

            <li>
              <a href="#about" onClick={closeMenu}>
                About
              </a>
            </li>

            <li>
              <a href="#services" onClick={closeMenu}>
                Services
              </a>
            </li>

            <li>
              <a href="#portfolio" onClick={closeMenu}>
                Portfolio
              </a>
            </li>

            <li>
              <a href="#process" onClick={closeMenu}>
                Process
              </a>
            </li>
          </ul>

          <a href="#contact" className="navbar-cta" onClick={closeMenu}>
            Let's Talk
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
