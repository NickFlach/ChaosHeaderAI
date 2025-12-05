import React from 'react';
import { Download, RefreshCw, Share2 } from 'lucide-react';

interface ResultDisplayProps {
  imageUrl: string;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageUrl, onRegenerate, isRegenerating }) => {
  
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `chaos-header-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full animate-fade-in-up">
      <div className="bg-gray-800/30 border border-gray-700 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
        {/* Header Preview Container (16:9 roughly) */}
        <div className="relative w-full aspect-[16/9] group">
          <img 
            src={imageUrl} 
            alt="Generated Header" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none" />
          
          {/* Overlay Guide for LinkedIn Safe Zone (Optional Visual Aid) */}
          <div className="absolute bottom-4 left-4 pointer-events-none opacity-50">
            <span className="text-[10px] text-white/70 bg-black/50 px-2 py-1 rounded">16:9 Aspect Ratio</span>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="p-4 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-700 bg-gray-900/50">
          <div>
            <h3 className="text-lg font-semibold text-white">Your Chaos Header</h3>
            <p className="text-sm text-gray-400">Perfectly chaotic, uniquely yours.</p>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
             <button
              onClick={onRegenerate}
              disabled={isRegenerating}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all
                ${isRegenerating 
                  ? 'bg-gray-800 text-gray-400 cursor-not-allowed' 
                  : 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-600 hover:border-gray-500'}
              `}
            >
              <RefreshCw className={`w-4 h-4 ${isRegenerating ? 'animate-spin' : ''}`} />
              {isRegenerating ? 'Mixing...' : 'Try Again'}
            </button>
            
            <button
              onClick={handleDownload}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-medium shadow-lg shadow-indigo-500/25 transition-all transform hover:scale-105"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
