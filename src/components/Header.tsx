/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Dumbbell, MapPin, Phone, Quote, Map, Clock, Globe } from 'lucide-react';
import { ADRESS_DETAILS } from '../data';
import { useLanguage } from '../LanguageContext';

interface HeaderProps {
  cartItemCount: number;
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export function Header({ cartItemCount, onOpenCart, onScrollToSection }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'am' : 'en');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white">
      {/* Upper Top Bar */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 text-slate-950 text-xs font-semibold px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {language === 'am' ? 'ቦሌ አትላስ፣ አዲስ አበባ፣ ኢትዮጵያ' : `${ADRESS_DETAILS.neighborhood}, ${ADRESS_DETAILS.city}, ${ADRESS_DETAILS.country}`}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 border-l border-slate-950/20 pl-4">
              <Clock className="w-3.5 h-3.5" />
              {t.openDaily}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href={`tel:${ADRESS_DETAILS.phoneDial}`} 
              className="flex items-center gap-1.5 hover:underline font-bold text-slate-950 cursor-pointer"
              id="top-hotline-link"
            >
              <Phone className="w-3.5 h-3.5 animate-pulse" />
              {t.hotline}: {ADRESS_DETAILS.phoneFormatted}
            </a>
          </div>
        </div>
      </div>

      {/* Main Grid Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Brand */}
          <div 
            onClick={() => onScrollToSection('hero')} 
            className="flex items-center gap-2.5 cursor-pointer group"
            id="logo-brand-btn"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-500/10 group-hover:scale-105 transition-transform duration-300">
              <Dumbbell className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <span className="block text-xl font-extrabold tracking-tight font-sans text-white group-hover:text-amber-400 transition-colors duration-200">
                {t.brandTitle.split(' ')[0]} <span className="text-amber-400 font-light">{t.brandTitle.split(' ').slice(1).join(' ') || 'FITNESS'}</span>
              </span>
              <span className="block text-[9px] uppercase tracking-widest text-slate-400 font-mono -mt-1">
                {t.brandSubtitle}
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="hidden md:flex items-center gap-6 text-xs lg:text-sm font-medium text-slate-300">
            <button 
              onClick={() => onScrollToSection('catalog')} 
              className="hover:text-amber-400 transition-colors py-2 text-left cursor-pointer"
            >
              {t.navCatalog}
            </button>
            <button 
              onClick={() => onScrollToSection('bundles')} 
              className="hover:text-amber-400 transition-colors py-2 text-left cursor-pointer"
            >
              {t.navBundles}
            </button>
            <button 
              onClick={() => onScrollToSection('planner')} 
              className="hover:text-amber-400 transition-colors py-2 text-left cursor-pointer flex items-center gap-1"
            >
              <Map className="w-3.5 h-3.5 text-amber-500" />
              {t.navPlanner}
            </button>
            <button 
              onClick={() => onScrollToSection('consultant')} 
              className="hover:text-amber-400 transition-colors py-2 text-left cursor-pointer"
            >
              {t.navAdvisor}
            </button>
            <button 
              onClick={() => onScrollToSection('location')} 
              className="hover:text-amber-400 transition-colors py-2 text-left cursor-pointer"
            >
              {t.navLocation}
            </button>
          </nav>

          {/* Right Action Widgets */}
          <div className="flex items-center gap-2">
            {/* Elegant Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 text-xs font-bold text-amber-400 hover:text-amber-300 transition-all shadow-sm cursor-pointer"
              title={language === 'en' ? 'Switch to Amharic (አማርኛ)' : 'ወደ እንግሊዝኛ ለመቀየር'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'አማርኛ' : 'EN'}</span>
              <span>{language === 'en' ? '🇪🇹' : '🇬🇧'}</span>
            </button>

            <button
              onClick={onOpenCart}
              className="relative flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700/80 hover:text-amber-400 border border-slate-700 transition-all duration-250 cursor-pointer text-xs sm:text-sm"
              id="quote-cart-trigger-btn"
            >
              <Quote className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden lg:inline font-semibold">{t.navQuoteRequest}</span>
              {cartItemCount > 0 ? (
                <span className="flex items-center justify-center w-5 h-5 text-[10px] font-bold text-slate-950 bg-amber-400 rounded-full animate-bounce">
                  {cartItemCount}
                </span>
              ) : (
                <span className="text-slate-400 text-xs hidden lg:inline">Empty</span>
              )}
            </button>

            <a
              href={`tel:${ADRESS_DETAILS.phoneDial}`}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 border border-amber-500/30 text-amber-400 hover:text-amber-300 font-semibold text-xs sm:text-sm transition-all shadow-md cursor-pointer"
              id="top-call-action-btn"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{t.callUs}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
