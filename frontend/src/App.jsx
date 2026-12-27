import Admin from "./pages/Admin";
import BackToTop from "./components/BackToTop";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Reveal from "./components/Reveal";
import Skills from "./components/Skills";

export default function App() {
  if(window.location.pathname === '/admin') {
    return <Admin />;
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Reveal><Experience /></Reveal>
        <Reveal><Projects /></Reveal>
        <Reveal><Skills /></Reveal>
        <Reveal><Education /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}