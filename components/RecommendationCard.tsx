
import React from 'react';
import { FaceShapeDetails, AnalysisResult } from '../types';
import { FACE_SHAPES_DATA } from '../constants';

interface RecommendationCardProps {
  result: AnalysisResult;
  previewUrl: string | null;
  persona: string;
  onReset: () => void;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ result, previewUrl, persona, onReset }) => {
  const details = FACE_SHAPES_DATA[result.detectedShape as keyof typeof FACE_SHAPES_DATA] || FACE_SHAPES_DATA['Oval'];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-neutral-100">
        <div className="grid lg:grid-cols-12">
          {/* Left Side: Generated Image */}
          <div className="lg:col-span-5 bg-neutral-100 relative min-h-[500px] lg:min-h-0">
            {previewUrl ? (
              <img 
                src={previewUrl} 
                alt="AI Style Preview" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center space-y-4">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-neutral-500 font-medium">Generating your dedicated style preview...</p>
              </div>
            )}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-white">
                <p className="text-[10px] uppercase tracking-widest font-bold text-white/70 mb-1">AI Generated Persona</p>
                <p className="font-medium text-sm">Target Style: {persona || 'Universal'}</p>
              </div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="lg:col-span-7 p-8 md:p-14 space-y-10">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                   <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {result.detectedShape}
                  </span>
                  <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {persona || 'Classic'}
                  </span>
                </div>
                <h2 className="text-5xl font-serif text-neutral-900 leading-tight">The {persona} Edit</h2>
              </div>
              <div className="px-5 py-3 bg-neutral-50 rounded-2xl border border-neutral-100 text-center">
                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Confidence</p>
                <p className="text-xl font-bold text-indigo-600">{(result.confidence * 100).toFixed(0)}%</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-8">
                <section>
                  <h3 className="text-[11px] font-black text-neutral-400 uppercase tracking-widest mb-3">Professional Analysis</h3>
                  <p className="text-neutral-700 leading-relaxed">{result.personaAnalysis}</p>
                </section>

                <section className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <h3 className="text-[11px] font-black text-indigo-600 uppercase tracking-widest mb-3">Dedicated Recommendation</h3>
                  <p className="text-indigo-900 font-bold text-xl leading-tight mb-2">
                    {result.suggestedSpecificFrame}
                  </p>
                  <p className="text-indigo-700/70 text-sm leading-relaxed">
                    This selection balances your {result.detectedShape.toLowerCase()} features with the sharp aesthetic of a {persona}.
                  </p>
                </section>
              </div>

              <div className="space-y-8">
                <section>
                  <h3 className="text-[11px] font-black text-neutral-400 uppercase tracking-widest mb-3">Best Frame Styles</h3>
                  <div className="flex flex-wrap gap-2">
                    {details.bestStyles.map(style => (
                      <span key={style} className="px-3 py-1.5 bg-neutral-100 text-neutral-800 rounded-lg text-xs font-semibold border border-neutral-200">
                        {style}
                      </span>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-[11px] font-black text-neutral-400 uppercase tracking-widest mb-3">Why it works</h3>
                  <p className="text-neutral-600 text-sm italic leading-relaxed">"{details.whyItWorks}"</p>
                </section>

                <div className="pt-6 border-t border-neutral-100 flex items-center justify-between">
                   <button 
                    onClick={onReset}
                    className="flex items-center gap-2 text-indigo-600 font-bold text-sm hover:underline"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    New Analysis
                  </button>
                  <button className="px-6 py-2.5 bg-neutral-900 text-white rounded-full text-xs font-bold hover:bg-black transition-colors">
                    Find Frames Near Me
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;
