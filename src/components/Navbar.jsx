import React, { useState, useEffect } from 'react';
import { navLinks } from '../data/content';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      // 1. Handle Background Blur on Scroll
      setScrolled(window.scrollY > 50);

      // 2. Handle Active Section Highlighting
      // We check which section is currently near the top of the viewport
      const currentSection = navLinks.find(link => {
        const element = document.getElementById(link.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the top of the section is within the top third of the viewport
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-background/80 backdrop-blur-md border-b border-white/5 py-3 shadow-lg' 
          : 'bg-transparent py-6'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 flex justify-between items-center">
        {/* Logo - Scrolls to Top */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform duration-300">
            SM
          </div>
          <span className="font-bold text-xl tracking-tight text-text">Muigai.</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a 
                href={`#${link.id}`} 
                className={`text-sm font-medium transition-colors duration-300 relative group ${
                  activeSection === link.id ? 'text-primary' : 'text-muted hover:text-primary'
                }`}
              >
                {link.label}
                {/* Active Dot Indicator */}
                <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full transition-all duration-300 ${
                  activeSection === link.id ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                }`}></span>
              </a>
            </li>
          ))}
          <li>
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-2 bg-surface border border-white/10 rounded-full text-sm font-bold text-text hover:border-primary hover:text-primary transition-all duration-300 shadow-sm"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button 
          className="md:hidden flex flex-col gap-1.5 z-50 group" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <span className={`h-0.5 w-6 bg-text transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2 bg-primary' : ''}`}></span>
          <span className={`h-0.5 w-6 bg-text transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`h-0.5 w-6 bg-text transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2 bg-primary' : ''}`}></span>
        </button>

        {/* Mobile Overlay */}
        <div className={`fixed inset-0 bg-background/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-transform duration-500 md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {navLinks.map((link) => (
            <a 
              key={link.id}
              href={`#${link.id}`} 
              className={`text-2xl font-bold transition-colors ${
                activeSection === link.id ? 'text-primary' : 'text-text hover:text-primary'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          
          {/* Mobile Resume Button */}
          <a 
            href="/resume.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-4 px-8 py-3 bg-primary text-white font-bold rounded-lg shadow-lg shadow-primary/25"
            onClick={() => setIsOpen(false)}
          >
            Download Resume
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;