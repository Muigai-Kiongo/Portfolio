import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NotFound from './components/NotFound'; // Import the new page

// This component holds your entire "One Page" portfolio
const Home = () => (
  <>
    <Navbar />
    <Hero />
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
          {/* The Main Route */}
          <Route path="/" element={<Home />} />
          
          {/* The "Catch All" Route for 404s */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;