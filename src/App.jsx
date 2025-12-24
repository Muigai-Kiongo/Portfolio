import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About'; 
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NotFound from './components/NotFound';

const Home = () => (
  <>
    <Navbar />
    <Hero />
    <About />   
    <Services />
    <Skills />
    <Experience />
    <Projects />
    <Contact />
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <div className="bg-background min-h-screen text-text font-sans selection:bg-primary selection:text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;