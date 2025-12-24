import React from 'react';
import { heroContent } from '../data/content';
import bgImg from '../assets/bg-img.jpg';

const Hero = () => {
  return (
    <section 
      id="hero" 
      className="relative flex items-center pt-24 pb-12 lg:py-0 lg:min-h-screen overflow-hidden bg-background"
    >
      
      {/* Background with Heavy Matte Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={bgImg} alt="Background" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/95 to-background/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        
        {/* Text Content */}
        <div className="space-y-6 lg:space-y-8 animate-slide-up order-2 lg:order-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Available for Hire
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight text-text">
            Building Digital <span className="text-primary">Excellence.</span>
          </h1>
          
          <p className="text-base md:text-lg text-muted max-w-lg mx-auto lg:mx-0 leading-relaxed">
            {heroContent.headline}. I bridge the gap between complex backend logic and intuitive frontend design.
          </p>
          
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
            <a href="#projects" className="px-6 py-3 lg:px-8 lg:py-4 bg-primary text-white font-bold rounded-lg hover:bg-orange-600 transition-all shadow-lg shadow-primary/25 hover:-translate-y-1 text-sm lg:text-base">
              View Work
            </a>
            <a href="#contact" className="px-6 py-3 lg:px-8 lg:py-4 bg-surface border border-white/10 text-text font-bold rounded-lg hover:bg-white/5 transition-all text-sm lg:text-base">
              Contact Me
            </a>
          </div>
        </div>

        {/* Floating Code Card Graphic */}
        <div className="order-1 lg:order-2 relative animate-fade-in flex justify-center lg:block" style={{ animationDelay: '0.3s' }}>
          {/* Blur Effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 lg:w-96 lg:h-96 bg-primary/10 rounded-full blur-[50px] lg:blur-[100px] -z-10"></div>
          
          {/* The Card: Compact on mobile, Full size on desktop */}
          <div className="bg-surface border border-white/10 p-4 lg:p-6 rounded-xl shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500 scale-90 lg:scale-100 max-w-[280px] lg:max-w-none mx-auto lg:mx-0">
            <div className="flex gap-2 mb-3 lg:mb-4 border-b border-white/5 pb-3 lg:pb-4">
              <div className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-red-500"></div>
              <div className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-yellow-500"></div>
              <div className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="font-mono text-xs lg:text-sm space-y-1.5 lg:space-y-2">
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