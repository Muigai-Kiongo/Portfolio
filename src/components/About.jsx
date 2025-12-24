import React from 'react';
import { aboutContent } from '../data/content';
import profileImg from '../assets/profile.jpg'; 

const About = () => {
  return (
    <section id="about" className="py-24 bg-surface border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Left Side: Profile Image Card */}
        <div className="relative group mx-auto lg:mx-0 max-w-sm w-full">
          
          {/* Decorative Back Glow */}
          <div className="absolute -inset-1 bg-gradient-to-br from-primary to-purple-600 rounded-2xl blur-lg opacity-30 group-hover:opacity-60 transition duration-500"></div>
          
          {/* The Image Container */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-background p-2">
            
            {/* Inner Border for 'Passport' feel */}
            <div className="relative rounded-xl overflow-hidden aspect-[4/5]"> {/* Aspect Ratio ensures passport shape */}
              <img 
                src={profileImg} 
                alt="Samuel Muigai" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
              />
              
              {/* Subtle Gradient Overlay at bottom for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-50"></div>
            </div>

            {/* Name Tag Effect (Optional, adds nice detail) */}
            <div className="text-center py-3 bg-background">
              <h3 className="text-text font-bold tracking-wide text-sm">SAMUEL MUIGAI</h3>
              <p className="text-primary text-xs font-mono uppercase">Software Developer</p>
            </div>
          </div>
        </div>

        {/* Right Side: Bio & Stats */}
        <div className="space-y-8 text-center lg:text-left">
          
          <div className="space-y-2">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Who I Am</span>
            <h2 className="text-3xl md:text-4xl font-bold text-text">About Me</h2>
          </div>
          
          <p className="text-muted text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
            {aboutContent}
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-white/5">
            <div className="p-4 rounded-xl bg-background/50 border border-white/5 hover:border-primary/30 transition-colors">
              <h4 className="text-3xl font-bold text-white mb-1">1+</h4>
              <p className="text-xs text-muted font-medium uppercase tracking-wide">Years Exp.</p>
            </div>
            
            <div className="p-4 rounded-xl bg-background/50 border border-white/5 hover:border-primary/30 transition-colors">
              <h4 className="text-3xl font-bold text-white mb-1">10+</h4>
              <p className="text-xs text-muted font-medium uppercase tracking-wide">Projects</p>
            </div>

            <div className="p-4 rounded-xl bg-background/50 border border-white/5 hover:border-primary/30 transition-colors col-span-2 sm:col-span-1">
              <h4 className="text-3xl font-bold text-white mb-1">100%</h4>
              <p className="text-xs text-muted font-medium uppercase tracking-wide">Satisfaction</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;