import { useEffect, useState } from "react";
import "../styles/FloatingWhatsApp.css";

function FloatingWhatsApp() {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY;

      if (currentScrollY < 80) {
        setIsExpanded(false);
      } else if (scrollDifference > 3) {
        // Scrolling down: expand
        setIsExpanded(true);
      } else if (scrollDifference < -3) {
        // Scrolling up: shrink
        setIsExpanded(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <a
      href="https://wa.me/2347071520394"
      target="_blank"
      rel="noopener noreferrer"
      className={`floating-whatsapp ${isExpanded ? "expanded" : ""}`}
      aria-label="Chat with me on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        width="27"
        height="27"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.01 3C8.84 3 3.02 8.82 3.02 15.99c0 2.29.6 4.52 1.74 6.48L3 29l6.7-1.76a13 13 0 0 0 6.3 1.61h.01c7.17 0 13-5.82 13-12.99 0-3.48-1.35-6.75-3.81-9.21A12.91 12.91 0 0 0 16.01 3Zm0 23.65h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-4.09 1.07 1.09-3.99-.26-.41a10.75 10.75 0 0 1-1.66-5.59c0-5.98 4.87-10.85 10.85-10.85 2.9 0 5.63 1.13 7.68 3.18a10.78 10.78 0 0 1 3.17 7.68c0 5.98-4.87 10.85-10.85 10.85Zm5.95-8.13c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.74.16-.22.33-.85 1.06-1.04 1.28-.19.22-.38.25-.71.08-.33-.16-1.39-.51-2.65-1.63-.98-.87-1.64-1.95-1.83-2.28-.19-.33-.02-.51.14-.67.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.06-.41-.03-.57-.08-.16-.74-1.79-1.01-2.45-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.72 0 1.61 1.17 3.16 1.34 3.38.16.22 2.3 3.51 5.57 4.92.78.34 1.39.55 1.87.7.79.25 1.51.21 2.08.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.42.19-1.55-.08-.14-.3-.22-.63-.38Z" />
      </svg>

      <span className="whatsapp-label">Chat on WhatsApp</span>
    </a>
  );
}

export default FloatingWhatsApp;
