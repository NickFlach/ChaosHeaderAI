import React from 'react';
import { Palette, Github } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 md:px-8 flex items-center justify-between border-b border-gray-800 bg-gray-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-600 rounded-lg shadow-[0_0_15px_rgba(79,70,229,0.5)]">
          <Palette className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
          ChaosHeader AI
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">About</a>
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-2 hover:bg-gray-800 rounded-full transition-colors"
        >
          <Github className="w-5 h-5 text-gray-400" />
        </a>
      </div>
    </header>
  );
};

export default Header;
