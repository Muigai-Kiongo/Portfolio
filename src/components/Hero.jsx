import React from 'react';
import { heroContent } from '../data/content';
import bgImg from '../assets/bg-img.jpg';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      
      {/* Background with Heavy Matte Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={bgImg} alt="Background" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/95 to-background/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="space-y-8 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Available for Hire
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-text">
            Building Digital <span className="text-primary">Excellence.</span>
          </h1>
          
          <p className="text-lg text-muted max-w-lg leading-relaxed">
            {heroContent.headline}. I bridge the gap between complex backend logic and intuitive frontend design.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-4 bg-primary text-white font-bold rounded-lg hover:bg-orange-600 transition-all shadow-lg shadow-primary/25 hover:-translate-y-1">
              View Work
            </a>
            <a href="#contact" className="px-8 py-4 bg-surface border border-white/10 text-text font-bold rounded-lg hover:bg-white/5 transition-all">
              Contact Me
            </a>
          </div>
        </div>

        {/* Floating Code Card Graphic */}
        <div className="hidden lg:block relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -z-10"></div>
          
          <div className="bg-surface border border-white/10 p-6 rounded-xl shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500">
            <div className="flex gap-2 mb-4 border-b border-white/5 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="font-mono text-sm space-y-2">
              <p><span className="text-purple-400">class</span> <span className="text-yellow-200">Engineer</span> <span className="text-text">{'{'}</span></p>
              <p className="pl-4 text-muted">// Crafting scalable solutions</p>
              <p className="pl-4"><span className="text-blue-400">constructor</span>() {'{'}</p>
              <p className="pl-8 text-text">this.<span className="text-primary">name</span> = <span className="text-green-400">"{heroContent.name}"</span>;</p>
              <p className="pl-8 text-text">this.<span className="text-primary">stack</span> = [<span className="text-green-400">"React"</span>, <span className="text-green-400">"Django"</span>];</p>
              <p className="pl-4 text-text">{'}'}</p>
              <p className="text-text">{'}'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;