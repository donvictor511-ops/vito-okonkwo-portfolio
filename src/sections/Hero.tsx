import { useEffect, useState } from "react";
import "../styles/Hero.css";

const animatedWords = [
  "digital solutions",
  "creative experiences",
  "modern applications",
];

function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = animatedWords[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText !== currentWord) {
      timeout = setTimeout(() => {
        setDisplayedText(currentWord.slice(0, displayedText.length + 1));
      }, 160);
    } else if (!isDeleting && displayedText === currentWord) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2500);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentWord.slice(0, displayedText.length - 1));
      }, 90);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex(
          (previousIndex) => (previousIndex + 1) % animatedWords.length,
        );
      }, 500);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, wordIndex]);

  return (
    <section className="hero" id="home">
      <div className="hero-container">
        {/* Left content */}
        <div className="hero-content hero-intro">
          <span className="hero-label">SOFTWARE DEVELOPER</span>

          <h1>
            I build ideas into{" "}
            <span className="hero-animated-word">{displayedText}</span> that
            work.
          </h1>

          <p className="hero-description">
            I build modern websites and software applications, combining clean
            code, thoughtful design and practical solutions to solve real-world
            problems.
          </p>

          <div className="hero-actions">
            <a href="#portfolio" className="hero-primary-button">
              Explore my projects
            </a>

            <a href="#contact" className="hero-secondary-button">
              Let's talk
            </a>
          </div>

          <p className="hero-note">
            Frontend · Backend · Full-Stack Development
          </p>
        </div>

        {/* Right content - Professional portrait */}
        <div className="hero-visual hero-intro hero-intro-delay">
          <div className="hero-image-wrapper">
            <img
              src="/images/profile.jpg"
              alt="Vito Okonkwo - Software Developer"
              className="hero-profile-image"
              width="1312"
              height="1199"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />

            <div className="hero-image-caption">
              <span>BUILDING WITH PURPOSE</span>
              <strong>Clean code. Practical solutions.</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
