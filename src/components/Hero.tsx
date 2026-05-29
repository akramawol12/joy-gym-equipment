/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Truck, Sparkles, PhoneCall, ChevronDown, Award } from 'lucide-react';
import { SHOWOOM_IMAGE, ADRESS_DETAILS } from '../data';
import { useLanguage } from '../LanguageContext';

interface HeroProps {
  onExploreCatalog: () => void;
  onExplorePlanner: () => void;
}

export function Hero({ onExploreCatalog, onExplorePlanner }: HeroProps) {
  const { t, language } = useLanguage();

  return (
    <section className="relative min-h-[85vh] flex items-center bg-slate-950 overflow-hidden text-white pt-10" id="hero">
      {/* Background Media with rich gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={SHOWOOM_IMAGE}
          alt="Joy Gym Premium Showroom"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-35 scale-102 filter brightness-[0.7] transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-900/30" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-amber-500/5 to-transparent pointer-events-none" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 flex flex-col justify-center">
        <div className="max-w-3xl space-y-8 animate-fade-in">
          {/* Tagline / Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.heroTagline}</span>
          </div>

          {/* Premium Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              {t.heroHeadline} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500">
                {t.heroHeadlineGold}
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 font-light max-w-2xl leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div>

          {/* Core Local Value Tags */}
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl max-w-xl backdrop-blur-sm space-y-2">
            <p className="text-xs text-slate-400 uppercase font-mono tracking-widest font-semibold">{language === 'am' ? 'የሾውሩም አድራሻ እና ስልክ' : 'Premium Showroom Location & Contact'}</p>
            <p className="text-sm text-slate-200 font-medium">
              📍 {t.locationLabel}
            </p>
            <p className="text-sm text-amber-400 font-bold flex items-center gap-1.5">
              📞 {language === 'am' ? 'ይደውሉ፡' : 'Call:'} <a href={`tel:${ADRESS_DETAILS.phoneDial}`} className="hover:underline">{ADRESS_DETAILS.phoneFormatted}</a> {language === 'am' ? 'በእለቱ የሾውሩም ጉብኝት ለማድረግ' : 'for same-day VIP showroom visits.'}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onExploreCatalog}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold hover:from-amber-400 hover:to-yellow-400 shadow-lg shadow-amber-500/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all text-center cursor-pointer text-base"
              id="hero-explore-catalog-btn"
            >
              {t.heroBtnCatalog}
            </button>
            <button
              onClick={onExplorePlanner}
              className="px-8 py-4 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-slate-100 font-semibold hover:text-white transition-all text-center cursor-pointer text-base"
              id="hero-explore-planner-btn"
            >
              {t.heroBtnPlanner}
            </button>
            <a
              href={`tel:${ADRESS_DETAILS.phoneDial}`}
              className="sm:hidden px-8 py-4 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 border border-amber-500/30 text-amber-400 font-bold flex items-center justify-center gap-2 text-center"
              id="hero-call-now-btn"
            >
              <PhoneCall className="w-5 h-5 shrink-0" />
              <span>{t.callUs}</span>
            </a>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 sm:mt-24 border-t border-slate-800/80 pt-10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-1">
                {t.warrantyFeatureTitle}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {t.warrantyFeatureDesc}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">
                {t.deliveryFeatureTitle}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {t.deliveryFeatureDesc}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">
                {t.showroomFeatureTitle}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {t.showroomFeatureDesc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-slate-500 animate-bounce pointer-events-none text-xs">
        <span>{language === 'am' ? 'ካታሎግ ለማየት ወደ ታች ይውረዱ' : 'Scroll to Explore Catalog'}</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
}
