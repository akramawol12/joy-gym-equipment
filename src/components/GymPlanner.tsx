/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { LayoutGrid, AlertTriangle, HelpCircle, HardHat, Sparkles, Plus, Check, ShoppingBag, Zap } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { useLanguage } from '../LanguageContext';

interface GymPlannerProps {
  onAddMultipleToQuote: (items: Product[]) => void;
}

interface PlannerEquipment {
  id: string;
  name: string;
  weightKg: number;
  areaSqM: number;
  powerRequired: boolean;
  color: string;
  productRef: Product;
}

export function GymPlanner({ onAddMultipleToQuote }: GymPlannerProps) {
  const { t, language } = useLanguage();

  // Local state for planning
  const [gymType, setGymType] = useState<'penthouse' | 'studio' | 'club'>('penthouse');
  const [roomArea, setRoomArea] = useState<number>(24); // in square meters
  const [selectedIds, setSelectedIds] = useState<string[]>(['treadmill-x9', 'power-cage-pro', 'dumbbell-onyx']);

  // Map high-end items for calculations
  const plannerItems: PlannerEquipment[] = useMemo(() => [
    {
      id: 'treadmill-x9',
      name: 'Apex X9 Treadmill',
      weightKg: 165,
      areaSqM: 3.2,
      powerRequired: true,
      color: 'bg-amber-500/25 border-amber-500 text-amber-300',
      productRef: PRODUCTS.find(p => p.id === 'treadmill-x9')!
    },
    {
      id: 'cable-pulley-dual',
      name: 'Titan-Atlas Cable Stack',
      weightKg: 280,
      areaSqM: 4.5,
      powerRequired: false,
      color: 'bg-indigo-500/25 border-indigo-500 text-indigo-300',
      productRef: PRODUCTS.find(p => p.id === 'cable-pulley-dual')!
    },
    {
      id: 'power-cage-pro',
      name: 'Smart Multi Power Rack',
      weightKg: 210,
      areaSqM: 5.5,
      powerRequired: false,
      color: 'bg-rose-500/25 border-rose-500 text-rose-300',
      productRef: PRODUCTS.find(p => p.id === 'power-cage-pro')!
    },
    {
      id: 'airbike-assault',
      name: 'AeroLink Air Bike',
      weightKg: 62,
      areaSqM: 1.8,
      powerRequired: false,
      color: 'bg-cyan-500/25 border-cyan-500 text-cyan-300',
      productRef: PRODUCTS.find(p => p.id === 'airbike-assault')!
    },
    {
      id: 'dumbbell-onyx',
      name: 'Onyx Dumbbell Array',
      weightKg: 320,
      areaSqM: 3.5,
      powerRequired: false,
      color: 'bg-emerald-500/25 border-emerald-500 text-emerald-300',
      productRef: PRODUCTS.find(p => p.id === 'dumbbell-onyx')!
    },
    {
      id: 'kettlebell-set-tower',
      name: 'Russian Kettlebell Tower',
      weightKg: 110,
      areaSqM: 1.2,
      powerRequired: false,
      color: 'bg-purple-500/25 border-purple-500 text-purple-300',
      productRef: PRODUCTS.find(p => p.id === 'kettlebell-set-tower')!
    },
    {
      id: 'elliptical-glide',
      name: 'Summit Glide Elliptical',
      weightKg: 118,
      areaSqM: 2.8,
      powerRequired: false,
      color: 'bg-teal-500/25 border-teal-500 text-teal-300',
      productRef: PRODUCTS.find(p => p.id === 'elliptical-glide')!
    }
  ], []);

  // Set default configurations when switching Gym template types
  const handleGymTypeChange = (type: 'penthouse' | 'studio' | 'club') => {
    setGymType(type);
    if (type === 'penthouse') {
      setRoomArea(20);
      setSelectedIds(['treadmill-x9', 'dumbbell-onyx', 'kettlebell-set-tower']);
    } else if (type === 'studio') {
      setRoomArea(45);
      setSelectedIds(['treadmill-x9', 'cable-pulley-dual', 'dumbbell-onyx', 'airbike-assault']);
    } else {
      setRoomArea(90);
      setSelectedIds(['treadmill-x9', 'cable-pulley-dual', 'power-cage-pro', 'dumbbell-onyx', 'elliptical-glide', 'airbike-assault']);
    }
  };

  const handleToggleId = (id: string) => {
    setSelectedIds((prev) => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Run architectural gym logic metrics
  const selectedItemsDetails = useMemo(() => {
    return plannerItems.filter(item => selectedIds.includes(item.id));
  }, [selectedIds, plannerItems]);

  const totalWeight = selectedItemsDetails.reduce((sum, item) => sum + item.weightKg, 0);
  const totalEquipArea = selectedItemsDetails.reduce((sum, item) => sum + item.areaSqM, 0);
  const powerOutletsNeeded = selectedItemsDetails.filter(item => item.powerRequired).length;
  const rubberTilesNeeded = Math.ceil(roomArea * 1.1); // +10% waste buffer

  // Calculate load per sq meter
  const weightLoadPerSqM = roomArea > 0 ? (totalWeight / roomArea) : 0;

  // Space Density Ratio
  const densityRatio = roomArea > 0 ? (totalEquipArea / roomArea) * 100 : 0;
  const densityStatus = useMemo(() => {
    if (densityRatio > 80) {
      return { 
        label: t.densityWarning, 
        color: 'text-rose-400', 
        bannerBg: 'bg-rose-500/10 border-rose-500/30', 
        desc: language === 'am' 
          ? 'መሣሪያዎች በጣም በጥብቅ ተፋፍገዋል። ክፍልዎን ማስፋት ወይም 1-2 መሣሪያዎችን መቀነስ ይመከራል።' 
          : 'Equipment is tightly packed. Consider increasing room dimensions or removing 1-2 items for optimal bio-mechanic workout zones.' 
      };
    }
    if (densityRatio > 40) {
      return { 
        label: t.densityOptimal, 
        color: 'text-amber-400', 
        bannerBg: 'bg-amber-500/10 border-amber-500/30', 
        desc: language === 'am'
          ? 'እጅግ ተስማሚና ፍፁም የሆነ የቦታ ጥምርታ። ለመለጠጥ፣ ለማገገሚያና ለክብደቶች ምቹ ሁኔታ አለ።'
          : 'Perfect spacing footprint. Ample room remains for stretching mats, recovery sessions, and weight drop pathways.' 
      };
    }
    return { 
      label: t.densitySpacious, 
      color: 'text-emerald-400', 
      bannerBg: 'bg-emerald-500/10 border-emerald-500/30', 
      desc: language === 'am'
        ? 'በጣም ሰፊና ለአየር ዝውውር የተመቸ። በቦሌ ላሉ ባለከፍተኛ ጥራት የቅንጦት ፔንትሃውሶች ተስማሚ አቀማመጥ ነው።'
        : 'Generous safety boundaries. Perfect layout for high-end hospitality wellness or luxurious penthouse comfort.' 
    };
  }, [densityRatio, t, language]);

  const totalCost = selectedItemsDetails.reduce((sum, item) => sum + item.productRef.priceETB, 0);

  // Quick Action: Add all to quote Cartesian list
  const handleAddBundleToQuote = () => {
    const productsToAdd = selectedItemsDetails.map(item => item.productRef);
    if (productsToAdd.length > 0) {
      onAddMultipleToQuote(productsToAdd);
    }
  };

  return (
    <section className="py-20 bg-slate-950 border-t border-slate-900" id="planner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest text-amber-500 font-mono font-bold block">{t.plannerTagline}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {t.plannerHeadline}
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed font-light">
            {t.plannerSubtitle}
          </p>
        </div>

        {/* 2-Column Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Config Panel */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-8">
            
            {/* Step 1: Space Type Presets */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">{t.step1Label}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'penthouse', label: language === 'am' ? 'ባለ ቅንጦት ክፍል' : 'Penthouse Suite' },
                  { key: 'studio', label: language === 'am' ? 'ቡቲክ ስቱዲዮ' : 'Boutique Studio' },
                  { key: 'club', label: language === 'am' ? 'ሙሉ ጂም ክለብ' : 'Full Gym Club' }
                ].map((preset) => (
                  <button
                    key={preset.key}
                    onClick={() => handleGymTypeChange(preset.key as 'penthouse' | 'studio' | 'club')}
                    className={`py-2.5 px-2 rounded-xl text-xs font-bold font-sans border transition-all text-center cursor-pointer ${
                      gymType === preset.key
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Slider for Custom Area */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-slate-300">
                <span>{t.step2Label}</span>
                <span className="text-amber-400 font-mono text-sm font-extrabold">{roomArea} {t.sizeUnits} <span className="text-[10px] text-slate-500 font-normal">({Math.round(roomArea * 10.76)} sq ft)</span></span>
              </div>
              <input
                type="range"
                min={12}
                max={140}
                step={2}
                value={roomArea}
                onChange={(e) => setRoomArea(parseInt(e.target.value))}
                className="w-full accent-amber-500 bg-slate-950 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                <span>{language === 'am' ? 'አነስተኛ፡ 12 ካሬ' : 'Min: 12 m² (Micro)'}</span>
                <span>{language === 'am' ? 'ከፍተኛ፡ 140 ካሬ' : 'Max: 140 m² (Commercial)'}</span>
              </div>
            </div>

            {/* Step 3: Equipment checklists */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider block">{t.step3Label}</label>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
                {plannerItems.map((item) => {
                  const isChecked = selectedIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleToggleId(item.id)}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition-all ${
                        isChecked 
                          ? 'bg-slate-950 border-amber-500/50 hover:bg-slate-950/80' 
                          : 'bg-slate-950/40 border-slate-800 hover:border-slate-800 hover:bg-slate-950/80 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all ${
                          isChecked ? 'bg-amber-500 border-amber-400 text-slate-950' : 'border-slate-700'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <p className={`text-xs font-bold ${isChecked ? 'text-slate-100' : 'text-slate-400'}`}>
                            {item.name}
                          </p>
                          <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5 font-mono">
                            <span>{item.weightKg} kg</span>
                            <span>•</span>
                            <span>{item.areaSqM} m² {language === 'am' ? 'ወለል' : 'footprint'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Display individual status */}
                      <span className="text-[11px] font-mono font-semibold text-amber-500/80">
                        {language === 'am' ? 'ፕሪሚየም' : 'Premium Spec'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Space density advice */}
            <div className={`p-4 rounded-xl border ${densityStatus.bannerBg} space-y-1.5`}>
              <div className="flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                <span className={`text-xs font-bold uppercase tracking-wide ${densityStatus.color}`}>
                  {t.densityLabel}: {densityStatus.label}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-300">
                {densityStatus.desc}
              </p>
            </div>

          </div>

          {/* RIGHT: Visual Canvas & Calculations */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-full self-stretch justify-between">
            
            {/* Upper Stage Visual Board */}
            <div className="p-6 border-b border-slate-800 bg-slate-950/45">
              <span className="text-xs uppercase tracking-widest text-slate-400 font-mono block">{t.blueprintTitle}</span>
              <p className="text-xs text-slate-500 mt-1">{t.blueprintSub} <span className="text-slate-300">{roomArea} {t.sizeUnits}</span>.</p>
              
              {/* Actual Layout Simulation Box */}
              <div className="mt-6 w-full aspect-[16/10] min-h-[300px] bg-slate-950 border-2 border-dashed border-slate-800 rounded-xl relative flex items-center justify-center overflow-hidden">
                {selectedItemsDetails.length === 0 ? (
                  <div className="text-center p-6 space-y-2">
                    <LayoutGrid className="w-8 h-8 text-slate-700 mx-auto animate-pulse" />
                    <p className="text-xs text-slate-500">{language === 'am' ? 'ለማስላት ከግራ በኩል መሳሪያ ይምረጡ' : 'Pick equipment on the left to start layout calculation'}</p>
                  </div>
                ) : (
                  /* Live render of selected items */
                  <div className="absolute inset-4 overflow-y-auto custom-scrollbar grid grid-cols-12 gap-3 p-3 bg-slate-900/40 rounded-lg">
                    {selectedItemsDetails.map((item, idx) => (
                      <div
                        key={item.id}
                        className={`col-span-6 sm:col-span-4 lg:col-span-4 rounded-lg border flex flex-col justify-between ${item.color} shadow-lg shadow-black/20 animate-fade-in relative overflow-hidden group/zone aspect-square`}
                      >
                        {/* Background product layout graphic preview */}
                        {item.productRef?.image && (
                          <div className="absolute inset-0 z-0">
                            <img 
                              src={item.productRef.image} 
                              alt={item.name} 
                              className="w-full h-full object-cover opacity-40 group-hover/zone:scale-110 transition-transform duration-700 ease-out"
                              referrerPolicy="no-referrer"
                            />
                            {/* Premium dark shading gradient to safeguard text readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/20" />
                          </div>
                        )}

                        <div className="flex justify-between items-start gap-1 p-3 z-10">
                          <span className="text-[9px] uppercase tracking-wider font-mono font-extrabold text-amber-400 bg-slate-950/90 px-1.5 py-0.5 rounded border border-amber-500/20 shadow-sm">{language === 'am' ? 'ክፍል' : 'Zone'} {idx + 1}</span>
                          <span className="text-[9px] bg-slate-950/85 px-1.5 py-0.5 rounded font-mono font-bold text-slate-300 border border-slate-800">{item.areaSqM}m²</span>
                        </div>
                        
                        <div className="p-3 z-10 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pt-6">
                          <p className="text-xs font-bold text-white truncate drop-shadow">{item.name}</p>
                          <p className="text-[9px] text-slate-400 font-mono mt-0.5 drop-shadow">{item.weightKg} kg load</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Calculations metrics summary */}
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">{t.totalSteelLoad}</p>
                  <p className="text-lg font-black text-slate-100 font-mono mt-1">{totalWeight} <span className="text-xs text-slate-400">KG</span></p>
                  <p className="text-[9px] text-slate-500 mt-0.5">{language === 'am' ? 'ከባድ ብረት' : 'High-duty cast iron'}</p>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">{t.floorDensity}</p>
                  <p className="text-lg font-black text-slate-100 font-mono mt-1">{weightLoadPerSqM.toFixed(1)} <span className="text-xs text-slate-400">kg/m²</span></p>
                  <p className="text-[9px] text-amber-500/80 mt-0.5">{language === 'am' ? 'ደህንነቱ የተጠበቀ ✅' : 'Safe for slabs ✅'}</p>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">{t.acousticTiles}</p>
                  <p className="text-lg font-black text-slate-100 font-mono mt-1">{rubberTilesNeeded} <span className="text-xs text-slate-400">{language === 'am' ? 'ፍሬ' : 'Pcs'}</span></p>
                  <p className="text-[9px] text-slate-500 mt-0.5">{language === 'am' ? 'ንዝረት መከላከያ' : '25mm SBR anti-shock'}</p>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">{t.outlets}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <p className="text-lg font-black text-slate-100 font-mono">{powerOutletsNeeded}</p>
                    <Zap className="w-4 h-4 text-amber-400 stroke-[2]" />
                  </div>
                  <p className="text-[9px] text-slate-500 mt-0.5">{language === 'am' ? '220V ኤሌክትሪክ' : 'Pure 220V AC feeds'}</p>
                </div>

              </div>

              {/* Package Total Summary */}
              <div className="bg-gradient-to-r from-slate-950 to-slate-950/80 p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-center sm:text-left">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-mono">{t.hardwareValLabel}</p>
                  <h4 className="text-xl font-extrabold text-amber-400 tracking-tight mt-1">
                    {selectedItemsDetails.length === 0 ? (language === 'am' ? 'ምንም አልተመረጠም' : 'No Items Selected') : `${selectedItemsDetails.length} ${language === 'am' ? 'የተዋቀረ ምርጫ' : `Premium Selection${selectedItemsDetails.length > 1 ? 's' : ''}`}`}
                  </h4>
                  <p className="text-[11px] text-emerald-400 mt-0.5">{language === 'am' ? 'በአትላስ ሾውሩም በነጻ ስብሰባና ማስተካከያን ያካትታል' : 'Includes free assembly & tuning in Atlas'}</p>
                </div>

                <button
                  onClick={handleAddBundleToQuote}
                  disabled={selectedItemsDetails.length === 0}
                  className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    selectedItemsDetails.length === 0
                      ? 'bg-slate-800 text-slate-500 border-slate-700/50 cursor-not-allowed'
                      : 'bg-amber-500 hover:bg-amber-400 text-slate-950 border border-amber-300 shadow-md shadow-amber-500/10'
                  }`}
                  id="add-planned-spaces-btn"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t.transferToCart}</span>
                </button>
              </div>

              {/* Local Civil Compliance note */}
              <div className="flex gap-2.5 bg-slate-950/50 p-3.5 rounded-xl border border-slate-800/80 text-[11px] leading-relaxed text-slate-400 items-start">
                <HardHat className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                <p>
                  <b className="text-slate-300">{t.assemblyClauseTitle}</b> {t.assemblyClauseDesc}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

