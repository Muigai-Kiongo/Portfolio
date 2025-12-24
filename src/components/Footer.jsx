import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold text-text tracking-tight">Samuel Muigai</h2>
          <p className="text-muted text-sm mt-1">Full-Stack Software Developer</p>
        </div>
        <div className="text-muted text-sm">
          &copy; {new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;