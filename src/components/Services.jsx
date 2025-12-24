import React from 'react';
import { services } from '../data/content';

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 relative z-10">
        <div className="text-center mb-20">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">What I Offer</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-text">Professional Services</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 bg-surface rounded-2xl border border-white/5 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-2xl mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-text mb-3">{service.title}</h3>
              <p className="text-muted text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;