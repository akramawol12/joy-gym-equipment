/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useLanguage } from '../LanguageContext';
import { Sparkles, Globe, Shield } from 'lucide-react';

export function LanguageOverlay() {
  const { showOverlay, setLanguage } = useLanguage();

  if (!showOverlay) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 backdrop-blur-md animate-fade-in">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_100%)] pointer-events-none" />
      
      {/* Elegantly styled centered luxury container */}
      <div className="relative w-full max-w-md mx-4 p-8 rounded-3xl bg-slate-900 border border-amber-500/30 shadow-[0_0_50px_rgba(212,175,55,0.15)] text-center overflow-hidden">
        {/* Elite design highlight */}
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl" />

        {/* Brand Icon or Crest */}
        <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 shadow-lg shadow-amber-550/20 mb-6 flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
            <Sparkles className="w-7 h-7 text-amber-500 animate-pulse" />
          </div>
        </div>

        {/* Dual language welcoming titles */}
        <div className="space-y-4">
          <div>
            <h1 className="text-3xl font-black text-white tracking-widest uppercase font-sans">
              JOY FITNESS
            </h1>
            <h2 className="text-xl font-bold text-amber-500 tracking-wide mt-1">
              ጆይ ፊልድ ፊቲነስ
            </h2>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent my-4" />

          {/* Bilingual callouts info */}
          <div className="space-y-3">
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Welcome to Addis Ababa's premier gym equipment importer. Please choose your language to begin customizing your quote.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              ወደ አዲስ አበባው የላቀ የጂም መሣሪያዎች አከፋፋይ በደህና መጡ። የዋጋ መጠየቂያዎን ለማዘጋጀት እባክዎን ቋንቋ ይምረጡ።
            </p>
          </div>
        </div>

        {/* Buttons for Selection */}
        <div className="mt-8 space-y-3">
          <button
            onClick={() => setLanguage('en')}
            className="w-full group relative py-3.5 px-6 rounded-2xl bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-800 hover:border-amber-500/55 text-white font-semibold transition-all duration-300 flex items-center justify-between shadow-xl hover:-translate-y-0.5 focus:outline-none"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl" aria-hidden="true">🇬🇧</span>
              <div className="text-left">
                <p className="text-sm font-bold tracking-wide">English Version</p>
                <p className="text-[10px] text-slate-500 font-medium font-mono">Bole Atlas Premium Catalog</p>
              </div>
            </div>
            <Globe className="w-4 h-4 text-slate-600 group-hover:text-amber-500 transition-colors" />
          </button>

          <button
            onClick={() => setLanguage('am')}
            className="w-full group relative py-3.5 px-6 rounded-2xl bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-800 hover:border-amber-500/55 text-white font-semibold transition-all duration-300 flex items-center justify-between shadow-xl hover:-translate-y-0.5 focus:outline-none"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl" aria-hidden="true">🇪🇹</span>
              <div className="text-left">
                <p className="text-sm font-bold tracking-wide text-amber-500">አማርኛ ስሪት</p>
                <p className="text-[10px] text-slate-500 font-medium font-mono">የቦሌ አትላስ ዋና ካታሎግ</p>
              </div>
            </div>
            <Globe className="w-4 h-4 text-slate-600 group-hover:text-amber-500 transition-colors" />
          </button>
        </div>

        {/* Trust badge */}
        <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-slate-500 font-mono">
          <Shield className="w-3.5 h-3.5 text-amber-500/60" />
          <span>BOLE ATLAS FLAGSHIP CODES SECURED</span>
        </div>
      </div>
    </div>
  );
}
