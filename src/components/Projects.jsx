import React from 'react';
import { projects } from '../data/content';

const Projects = () => {
  // Helper to get color classes based on language
  const getLangColor = (color) => {
    const colors = {
      blue: 'bg-blue-500',
      yellow: 'bg-yellow-400',
      purple: 'bg-purple-500',
      cyan: 'bg-cyan-400',
      orange: 'bg-orange-500',
    };
    return colors[color] || 'bg-gray-400';
  };

  return (
    <section id="projects" className="py-24 bg-background relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Open Source</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 text-text">Featured Repositories</h2>
          </div>
          <a 
            href="https://github.com/Muigai-Kiongo" 
            target="_blank" 
            rel="noreferrer" 
            className="text-muted hover:text-primary transition-colors flex items-center gap-2 font-mono text-sm"
          >
            github.com/Muigai-Kiongo <span className="text-xl">&rarr;</span>
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <a 
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer" 
              className="group bg-surface rounded-xl border border-white/5 p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 flex flex-col shadow-lg cursor-pointer"
            >
              {/* Header: Icon + Title + Public Tag */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-muted group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path></svg>
                  <h3 className="text-lg font-bold text-text group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </div>
                <span className="px-2 py-0.5 text-xs border border-white/10 rounded-full text-muted">Public</span>
              </div>

              {/* Description */}
              <p className="text-muted text-sm leading-relaxed mb-6 flex-1">
                {project.desc}
              </p>
              
              {/* Footer: Tech Stack + Links */}
              <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between text-xs text-muted">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-3 h-3 rounded-full ${getLangColor(project.color)}`}></span>
                    <span>{project.language}</span>
                  </div>
                  {/* Stars (Mocked) */}
                  <div className="flex items-center gap-1 hover:text-white transition-colors">
                     <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                     <span>{project.stars}</span>
                  </div>
                  {/* Forks (Mocked) */}
                  <div className="flex items-center gap-1 hover:text-white transition-colors">
                     <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                     <span>{project.forks}</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;