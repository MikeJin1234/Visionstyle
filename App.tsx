
import React, { useState, useCallback } from 'react';
import CameraView from './components/CameraView';
import RecommendationCard from './components/RecommendationCard';
import { analyzeFaceShape, generateStylePreview } from './services/gemini';
import { AnalysisResult } from './types';

const App: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showApp, setShowApp] = useState(false);
  
  // Preferences state
  const [persona, setPersona] = useState('');
  const [lensType, setLensType] = useState<'Transparent' | 'Shades'>('Transparent');
  const [lensColor, setLensColor] = useState('');

  const styleChips = [
    'Tech Founder', 'Mystic Scholar', 'Finance Analyst', 
    'President', 'Old School Gangster', 'Avant-Garde Artist', 'Cyberpunk', 'Classic Professional'
  ];

  const lensColorChips = [
    'Charcoal Gray', 'Sunset Amber', 'Ocean Blue', 'Emerald Green', 'Rose Pink', 'Midnight Black', 'Classic Clear'
  ];

  const handleCapture = useCallback(async (imageData: string) => {
    setIsAnalyzing(true);
    setError(null);
    setPreviewUrl(null);
    try {
      const prefs = {
        persona: persona || 'Classic Professional',
        lensType,
        color: lensColor || (lensType === 'Shades' ? 'Dark' : 'Clear')
      };

      // 1. Analyze face and persona using the captured photo and all preferences
      const analysis = await analyzeFaceShape(imageData, prefs.persona, prefs.lensType, prefs.color);
      setResult(analysis);
      
      // 2. Generate dedicated style image based on the SAME captured photo and preferences
      const preview = await generateStylePreview(
        imageData,
        analysis.detectedShape, 
        prefs.persona, 
        analysis.suggestedSpecificFrame,
        prefs.lensType,
        prefs.color
      );
      setPreviewUrl(preview);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setIsAnalyzing(false);
    }
  }, [persona, lensType, lensColor]);

  const handleReset = () => {
    setResult(null);
    setPreviewUrl(null);
    setError(null);
    setPersona('');
    setLensType('Transparent');
    setLensColor('');
  };

  const LandingPage = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-3xl space-y-8 animate-in fade-in zoom-in duration-1000">
        <div className="inline-block px-4 py-1 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-black tracking-[0.2em] uppercase mb-4">
          AI-POWERED OPTICS
        </div>
        <h1 className="text-6xl md:text-8xl font-serif text-neutral-900 leading-[1.1] tracking-tight">
          Mirror Your <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 italic">Ambition.</span>
        </h1>
        <p className="text-xl text-neutral-600 max-w-xl mx-auto leading-relaxed">
          Your eyewear should speak for you. We use computer vision to match your face shape with iconic, high-character style identities and custom lens aesthetics.
        </p>
        <div className="pt-8">
          <button 
            onClick={() => setShowApp(true)}
            className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-300 bg-neutral-900 rounded-full hover:bg-indigo-600 hover:shadow-2xl hover:shadow-indigo-200"
          >
            Start Digital Fitting
            <svg className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <header className="fixed top-0 inset-x-0 z-50 px-8 py-8 flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto cursor-pointer group" onClick={() => { setShowApp(false); handleReset(); }}>
          <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:bg-indigo-600 transition-colors shadow-lg">V</div>
          <span className="font-serif text-2xl text-neutral-900 tracking-tight">VisionStyle</span>
        </div>
        <div className="hidden md:flex gap-10 pointer-events-auto">
          {['Frames', 'Analysis', 'Identity'].map(item => (
            <button key={item} className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.2em] hover:text-indigo-600 transition-colors">{item}</button>
          ))}
        </div>
      </header>

      {!showApp ? (
        <LandingPage />
      ) : (
        <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
          {!result ? (
            <div className="space-y-16">
              <div className="grid lg:grid-cols-2 gap-16 items-start">
                <div className="space-y-12">
                  <div className="space-y-4">
                    <h2 className="text-5xl font-serif text-neutral-900">Style <span className="italic">Preferences</span></h2>
                    <p className="text-neutral-500 text-lg leading-relaxed">Customize your vibe. Choose iconic styles from perfectly round to aggressive geometric shapes.</p>
                  </div>
                  
                  <div className="space-y-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">1. Identity & Vibe</label>
                      <input 
                        type="text" 
                        value={persona}
                        onChange={(e) => setPersona(e.target.value)}
                        placeholder="e.g. Neo-Noir Gangster, Zen Scholar..."
                        className="w-full bg-white border-2 border-neutral-100 p-5 rounded-2xl focus:border-indigo-600 focus:outline-none transition-all text-lg shadow-sm"
                      />
                      <div className="flex flex-wrap gap-2 pt-2">
                        {styleChips.map(chip => (
                          <button
                            key={chip}
                            onClick={() => setPersona(chip)}
                            className={`px-4 py-2 rounded-full text-[11px] font-bold transition-all border ${
                              persona === chip 
                                ? 'bg-indigo-600 border-indigo-600 text-white' 
                                : 'bg-white border-neutral-100 text-neutral-500 hover:border-indigo-200'
                            }`}
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">2. Lens Function</label>
                      <div className="flex gap-4">
                        {['Transparent', 'Shades'].map((type) => (
                          <button
                            key={type}
                            onClick={() => {
                              setLensType(type as any);
                              if (type === 'Transparent') setLensColor('Classic Clear');
                            }}
                            className={`flex-1 p-4 rounded-2xl border-2 font-bold transition-all flex items-center justify-center gap-3 ${
                              lensType === type 
                                ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                                : 'bg-white border-neutral-100 text-neutral-500 hover:border-indigo-200'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">3. Lens Color & Tint</label>
                      <input 
                        type="text" 
                        value={lensColor}
                        onChange={(e) => setLensColor(e.target.value)}
                        placeholder="e.g. Gradient Purple, Silver Mirror..."
                        className="w-full bg-white border-2 border-neutral-100 p-5 rounded-2xl focus:border-indigo-600 focus:outline-none transition-all text-lg shadow-sm"
                      />
                      <div className="flex flex-wrap gap-2 pt-2">
                        {lensColorChips.map(color => (
                          <button
                            key={color}
                            onClick={() => {
                              setLensColor(color);
                              if (color === 'Classic Clear') setLensType('Transparent');
                              else setLensType('Shades');
                            }}
                            className={`px-4 py-2 rounded-full text-[11px] font-bold transition-all border ${
                              lensColor === color 
                                ? 'bg-indigo-600 border-indigo-600 text-white' 
                                : 'bg-white border-neutral-100 text-neutral-500 hover:border-indigo-200'
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8 sticky top-32">
                  <div className="text-center lg:text-left mb-4">
                    <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Final Step: Take Photo</label>
                  </div>
                  <CameraView onCapture={handleCapture} isAnalyzing={isAnalyzing} />
                  {error && (
                    <div className="p-5 bg-red-50 text-red-600 rounded-2xl border border-red-100 font-medium text-sm">
                      {error}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <RecommendationCard 
              result={result} 
              previewUrl={previewUrl} 
              persona={persona || 'Classic Professional'}
              onReset={handleReset} 
            />
          )}
        </main>
      )}
    </div>
  );
};

export default App;
