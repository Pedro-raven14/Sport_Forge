import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Method from './components/Method';
import Programs from './components/Programs';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import About from './components/About';
import HowToStart from './components/HowToStart';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function CustomCursor() {
  const dotRef = useRef(null);

  useEffect(() => {
    const moveDot = (e) => {
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', moveDot);
    return () => window.removeEventListener('mousemove', moveDot);
  }, []);

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Method />
        <Programs />
        <Testimonials />
        <Gallery />
        <About />
        <HowToStart />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
