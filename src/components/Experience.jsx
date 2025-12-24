import React from 'react';
import { experience } from '../data/content';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text">Career Path</h2>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {experience.map((job, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              {/* Timeline Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-surface shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:border-primary transition-colors">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
              </div>
              
              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-surface p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-all shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-text text-lg">{job.role}</h3>
                  <time className="font-mono text-xs text-primary">{job.date}</time>
                </div>
                <div className="text-muted font-medium mb-3 text-sm">{job.company}</div>
                <p className="text-muted text-sm leading-relaxed">
                  {job.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;