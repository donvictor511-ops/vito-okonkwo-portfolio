import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Portfolio from "./sections/Portfolio";
import Process from "./sections/Process";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import useScrollReveal from "./hooks/useScrollReveal";
import "./styles/Animations.css";

function App() {
  // Activate scroll reveal animations
  useScrollReveal();

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Process />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
