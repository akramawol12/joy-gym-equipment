/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product } from '../types';
import { Shield, Sparkles, Check, ChevronDown, ListPlus, Flame, CheckCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onAddToQuote: (product: Product) => void;
  isInQuoteList: boolean;
}

export function ProductCard({ product, onAddToQuote, isInQuoteList }: ProductCardProps) {
  const [showSpecs, setShowSpecs] = useState(false);
  const { t, language } = useLanguage();

  return (
    <div 
      className="group relative flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-amber-500/40 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-amber-500/5 hover:-translate-y-1"
      id={`product-card-${product.id}`}
    >
      {/* Upper Media Block */}
      <div className="relative aspect-4/3 w-full bg-slate-950 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
        />
        {/* Badges Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {product.isBestSeller && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-wide shadow-md">
              <Flame className="w-3 h-3 fill-slate-950" />
              {t.bestSeller}
            </span>
          )}
          {product.isNew && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-teal-500 text-white text-[10px] font-extrabold uppercase tracking-wide shadow-md">
              <Sparkles className="w-3 h-3 fill-current" />
              {t.newArrival}
            </span>
          )}
        </div>

        {/* Dynamic Warranty overlay bottom corner */}
        <div className="absolute bottom-3 right-3 bg-slate-950/80 border border-slate-800 px-2 py-1 rounded text-[10px] text-slate-300 font-medium tracking-wide flex items-center gap-1 backdrop-blur-md">
          <Shield className="w-3 h-3 text-amber-400" />
          <span>{product.warrantyYears} {t.warrantyLabel}</span>
        </div>
      </div>

      {/* Main Metadata Info Panel */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-3.5">
          <div className="flex justify-between items-start gap-1">
            <span className="text-[10px] uppercase tracking-widest text-amber-500 font-mono font-bold">
              {product.brand} • {product.category}
            </span>
            {product.inStock ? (
              <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                {t.activeStatus}
              </span>
            ) : (
              <span className="text-[10px] text-slate-400 uppercase bg-slate-800 px-2 py-0.5 rounded font-mono">
                {t.preorderStatus}
              </span>
            )}
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-100 group-hover:text-amber-400 transition-colors duration-200 line-clamp-1">
              {product.name}
            </h3>
            <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Features Highlights Bullet tags */}
          <ul className="space-y-1.5 pt-2">
            {product.features.slice(0, 2).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                <Check className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-5 mt-4 border-t border-slate-800 space-y-4">
          {/* Price Tag */}
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-slate-400 font-medium">{language === 'am' ? 'ቦሌ ሾውሩም፡' : 'Bole Showroom:'}</span>
            <span className="text-sm font-bold text-amber-500 tracking-tight uppercase">
              {t.priceOnRequest}
            </span>
          </div>

          {/* Interactive Specifications Toggler */}
          <div className="bg-slate-950/50 rounded-xl overflow-hidden border border-slate-800/80">
            <button
              onClick={() => setShowSpecs(!showSpecs)}
              className="w-full flex justify-between items-center px-3.5 py-2.5 text-xs text-slate-300 font-semibold hover:bg-slate-800/30 font-mono transition-colors text-left cursor-pointer"
              id={`specs-btn-${product.id}`}
            >
              <span>{t.specsLabel}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-250 ${showSpecs ? 'rotate-180' : ''}`} />
            </button>
            {showSpecs && (
              <div className="px-3.5 pb-3.5 pt-1.5 border-t border-slate-900 bg-slate-950/80 space-y-2 animate-slide-down">
                {product.specs.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <span className="w-1 h-1 bg-amber-500 rounded-full" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add to Quote CTA Action */}
          <button
            onClick={() => onAddToQuote(product)}
            className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
              isInQuoteList 
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 hover:bg-emerald-500/30' 
                : 'bg-slate-800 text-white hover:bg-amber-500 hover:text-slate-950 border border-slate-700 hover:border-amber-400'
            }`}
            id={`add-to-quote-btn-${product.id}`}
          >
            {isInQuoteList ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>{t.btnAddedToQuote}</span>
              </>
            ) : (
              <>
                <ListPlus className="w-4 h-4" />
                <span>{t.btnAddToQuote}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

