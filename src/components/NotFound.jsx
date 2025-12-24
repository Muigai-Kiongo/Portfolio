import React from 'react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-5 text-center relative overflow-hidden">
      
      {/* Background Decor: Large Faded 404 */}
      <h1 className="text-[12rem] md:text-[20rem] font-bold text-white/5 absolute select-none pointer-events-none blur-sm">
        404
      </h1>

      <div className="relative z-10 max-w-lg w-full space-y-8 animate-fade-in">
        
        {/* Code Error Block */}
        <div className="bg-surface border border-white/5 rounded-xl p-6 shadow-2xl text-left font-mono text-sm transform rotate-1 hover:rotate-0 transition-transform duration-300">
          <div className="flex gap-2 mb-4 border-b border-white/5 pb-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="space-y-2">
            <p><span className="text-purple-400">const</span> <span className="text-yellow-200">location</span> = <span className="text-green-400">"{window.location.pathname}"</span>;</p>
            <p><span className="text-purple-400">if</span> (!<span className="text-blue-400">found</span>) {'{'}</p>
            <p className="pl-4 text-red-400">throw <span className="text-purple-400">new</span> Error(<span className="text-green-400">"Page not found"</span>);</p>
            <p className="text-text">{'}'}</p>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-text">
            Lost in <span className="text-primary">Space?</span>
          </h2>
          <p className="text-muted">
            The page you are looking for doesn't exist or has been moved.
          </p>
        </div>

        {/* Action Button */}
        <a 
          href="/" 
          className="inline-block px-8 py-3 bg-primary text-white font-bold rounded-lg shadow-lg shadow-primary/25 hover:bg-orange-600 hover:-translate-y-1 transition-all"
        >
          Return Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;