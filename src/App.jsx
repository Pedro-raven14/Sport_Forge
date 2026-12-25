import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Methode from './components/Methode';
import Programmes from './components/Programmes';
import Studio from './components/Studio';
import Apropos from './components/Apropos';
import Process from './components/Process';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

/*
  DiagonalDivider — séparateur clip-path entre sections.
  direction: 'down' → coin bas-droit coupé (noir vers blanc)
             'up'   → coin haut-droit coupé (blanc vers noir)
*/
function DiagonalDivider({ from = '#0a0a0a', to = '#f5f4f0', direction = 'down' }) {
  if (direction === 'down') {
    // Fond de la section précédente (from) avec un coin bas-droit vers la couleur suivante (to)
    return (
      <div style={{ position: 'relative', height: '80px', backgroundColor: to, marginTop: '-1px' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: from,
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 0)',
          }}
        />
      </div>
    );
  }
  // direction === 'up'
  return (
    <div style={{ position: 'relative', height: '80px', backgroundColor: to, marginTop: '-1px' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: from,
          clipPath: 'polygon(0 0, 100% 0, 0 100%)',
        }}
      />
    </div>
  );
}

function HomePage() {
  return (
    <>
      {/* 1 — Hero (fond noir) */}
      <Hero />

      {/* 2 — Stats (fond noir) — transition depuis Hero */}
      <Stats />

      {/* Diagonal noir → blanc cassé */}
      <DiagonalDivider from="#0a0a0a" to="#f5f4f0" direction="down" />

      {/* 3 — Méthode (fond blanc cassé) */}
      <Methode />

      {/* Diagonal blanc cassé → noir */}
      <DiagonalDivider from="#f5f4f0" to="#0a0a0a" direction="up" />

      {/* 4 — Programmes (fond noir) */}
      <Programmes />

      {/* 5 — Studio (fond noir) */}
      <Studio />

      {/* Diagonal noir → blanc cassé */}
      <DiagonalDivider from="#0a0a0a" to="#f5f4f0" direction="down" />

      {/* 6 — À propos (fond blanc cassé) */}
      <Apropos />

      {/* 7 — Process (fond blanc cassé) */}
      <Process />

      {/* Diagonal blanc cassé → noir */}
      <DiagonalDivider from="#f5f4f0" to="#0a0a0a" direction="up" />

      {/* 8 — FAQ (fond noir) */}
      <FAQ />

      {/* Diagonal noir → blanc cassé */}
      <DiagonalDivider from="#0a0a0a" to="#f5f4f0" direction="down" />

      {/* 9 — Contact (fond blanc cassé) */}
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
