import { useState, useEffect } from 'react';
import ThreeCanvas from './components/ThreeCanvas';
import Nav from './components/Nav';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import './App.css';

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 1200);
  }, []);

  if (!loaded) {
    return (
      <div className="loading-screen">
        <div className="loader-ring"></div>
        <p className="loader-text">Initializing...</p>
      </div>
    );
  }

  return (
    <>
      <ThreeCanvas />
      <Nav />
      <main className="main-content">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

export default App;
