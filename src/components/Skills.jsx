import React from 'react';
import { skills } from '../data/content';

const Skills = () => {
  return (
    <section id="expertise" className="py-24 bg-background border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5">
        <div className="mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">Tech Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-text">Technical Proficiency</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, skillList], index) => (
            <div 
              key={category} 
              className="bg-surface p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors"
            >
              <h3 className="text-xl font-bold text-text mb-6 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                {category}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {skillList.split(',').map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 bg-background border border-white/5 text-muted text-sm font-medium rounded-md hover:text-primary hover:border-primary/30 transition-colors cursor-default"
                  >
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;