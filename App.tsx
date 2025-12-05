import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import { generateHeaderImage } from './services/geminiService';
import { AppState } from './types';
import { Sparkles, Zap, AlertCircle, Gauge } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [chaosLevel, setChaosLevel] = useState<number>(50);

  const handleImageSelected = (file: File) => {
    setSelectedImage(file);
    setGeneratedImageUrl(null);
    setError(null);
    setAppState(AppState.IDLE);
  };

  const handleClear = () => {
    setSelectedImage(null);
    setGeneratedImageUrl(null);
    setError(null);
    setAppState(AppState.IDLE);
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;

    setAppState(AppState.GENERATING);
    setError(null);

    try {
      const url = await generateHeaderImage(selectedImage, chaosLevel);
      setGeneratedImageUrl(url);
      setAppState(AppState.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Failed to generate image. Please try again.");
      setAppState(AppState.ERROR);
    }
  };

  const getChaosLabel = (level: number) => {
    if (level < 30) return "Structured & Geometric";
    if (level < 70) return "Balanced Chaos";
    return "Total Entropy";
  };

  const getChaosColor = (level: number) => {
    if (level < 30) return "text-cyan-400";
    if (level < 70) return "text-indigo-400";
    return "text-pink-500";
  };

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-gray-900 to-black text-white selection:bg-indigo-500/30">
      <Header />
      
      <main className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Hero Section */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wide mb-4">
            <Zap className="w-3 h-3" />
            Powered by Gemini 2.5 Flash
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
            Turn your Logo into <br />
            <span className="text-indigo-400 italic">Chaotic Art</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg leading-relaxed">
            Upload your brand logo and let our AI deconstruct it into a stunning, chaotic abstract header for your LinkedIn profile.
          </p>
        </div>

        {/* Input Section */}
        <div className="flex flex-col items-center justify-center space-y-8">
          <ImageUploader 
            onImageSelected={handleImageSelected} 
            selectedImage={selectedImage}
            onClear={handleClear}
          />

          {/* Chaos Slider - Only show when image is selected */}
          {selectedImage && (
            <div className="w-full max-w-xl p-6 rounded-2xl bg-gray-800/50 border border-gray-700 backdrop-blur-sm animate-fade-in-up">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-gray-400" />
                  <span className="font-semibold text-gray-200">Chaos Level</span>
                </div>
                <span className={`text-sm font-bold ${getChaosColor(chaosLevel)} transition-colors duration-300`}>
                  {getChaosLabel(chaosLevel)} ({chaosLevel}%)
                </span>
              </div>
              
              <input
                type="range"
                min="0"
                max="100"
                value={chaosLevel}
                onChange={(e) => setChaosLevel(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
              
              <div className="flex justify-between mt-2 text-xs text-gray-500 font-medium">
                <span>Order</span>
                <span>Entropy</span>
              </div>
            </div>
          )}

          {/* Action Button */}
          {selectedImage && appState !== AppState.SUCCESS && (
            <button
              onClick={handleGenerate}
              disabled={appState === AppState.GENERATING}
              className={`
                group relative px-8 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(79,70,229,0.3)] 
                transition-all duration-300 transform hover:scale-105 active:scale-95
                ${appState === AppState.GENERATING 
                  ? 'bg-gray-800 text-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_auto] animate-gradient text-white hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]'}
              `}
            >
              <div className="flex items-center gap-3">
                {appState === AppState.GENERATING ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Generating Chaos...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    <span>Generate Header</span>
                  </>
                )}
              </div>
            </button>
          )}

          {/* Error Message */}
          {appState === AppState.ERROR && error && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
        </div>

        {/* Results Section */}
        {generatedImageUrl && (
          <div className="mt-16 border-t border-gray-800 pt-16">
            <ResultDisplay 
              imageUrl={generatedImageUrl} 
              onRegenerate={handleGenerate}
              isRegenerating={appState === AppState.GENERATING}
            />
          </div>
        )}
      </main>

      <footer className="w-full py-8 text-center text-gray-600 text-sm mt-auto border-t border-gray-900">
        <p>&copy; {new Date().getFullYear()} ChaosHeader AI. Created with Gemini 2.5 Flash.</p>
      </footer>

      {/* Tailwind Animation Utilities */}
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #6366f1;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
          margin-top: -6px; /* You need to specify a margin in Chrome, but in Firefox and IE it is automatic */
        }
        input[type=range]::-webkit-slider-runnable-track {
          width: 100%;
          height: 8px;
          cursor: pointer;
          background: #374151;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default App;
