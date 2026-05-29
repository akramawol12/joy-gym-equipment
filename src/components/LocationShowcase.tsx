/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Phone, Clock, FileCheck, ShieldCheck, Map, Truck, Landmark, Compass } from 'lucide-react';
import { ADRESS_DETAILS } from '../data';

export function LocationShowcase() {
  return (
    <section className="py-20 bg-slate-950 border-t border-slate-900" id="location">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Grid */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest text-amber-500 font-mono font-bold block">Visit Our Showroom</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Bole Atlas Elite Showroom
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed font-light">
            Walk into our flagship store in Addis Ababa to weight-test our hardware, inspect weld thickness, test mechanical smooth pulley systems, or draft detailed floor blueprints with our advisors.
          </p>
        </div>

        {/* 2-Column Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Spatial & Directions mapping details */}
          <div className="lg:col-span- così lg:col-span-5 space-y-8 flex flex-col justify-between">
            
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Landmark className="text-amber-400 w-5.5 h-5.5" />
                <span>Showroom Location Parameters</span>
              </h3>

              <div className="space-y-4">
                
                {/* Micro block 1 */}
                <div className="flex gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                    <MapPin className="text-amber-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">Bole Atlas Core District</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Atlas Road Junction, central Bole lifestyle avenue. Conveniently located near luxury apartments and elite hotels in Addis Ababa, Ethiopia.
                    </p>
                  </div>
                </div>

                {/* Micro block 2 */}
                <div className="flex gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                    <Phone className="text-amber-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">Direct Showroom Helpline</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Call <a href={`tel:${ADRESS_DETAILS.phoneDial}`} className="text-amber-400 font-bold hover:underline">{ADRESS_DETAILS.phoneFormatted}</a> for live product stock checks or private consultations.
                    </p>
                  </div>
                </div>

                {/* Micro block 3 */}
                <div className="flex gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                    <Clock className="text-amber-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">Store Hours (Open Daily)</h4>
                    <ul className="text-xs text-slate-400 mt-1 space-y-1">
                      <li>• Monday – Saturday: 8:30 AM – 8:00 PM</li>
                      <li>• Sunday: 10:00 AM – 5:00 PM</li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>

            {/* Direct Dial Callout banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 space-y-4 shadow-xl">
              <div>
                <h4 className="text-base font-black uppercase tracking-wide">Call Right Now</h4>
                <p className="text-xs opacity-90 mt-1 leading-relaxed font-semibold">Immediate assistance, custom freight, or same-day installation coordination in any area of Addis.</p>
              </div>
              <a
                href={`tel:${ADRESS_DETAILS.phoneDial}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-950 font-black text-white text-xs tracking-wider uppercase transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-500 animate-pulse stroke-[2.5]" />
                <span>Tap to Call: {ADRESS_DETAILS.phoneFormatted}</span>
              </a>
            </div>

          </div>

          {/* Column 2: Vector directions schematic representation */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <Compass className="text-amber-500 w-5 h-5" />
                  <span>Showroom Directory & Map Guide</span>
                </h3>
                <span className="text-[10px] text-slate-500 font-mono">ADIS ABABA • DIRECTORY</span>
              </div>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Our premium showroom features secure garage parking and hands-on trial spaces. Follow our simple roadmap markers to find us:
              </p>

              {/* Styled Visual Map Schematic */}
              <div className="my-6 p-4 rounded-2xl bg-slate-950 border border-slate-800 relative space-y-6">
                
                {/* Atlas Junction Node representation */}
                <div className="grid grid-cols-3 items-center gap-4 text-center text-xs text-slate-400 select-none">
                  <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl">
                    <p className="font-bold text-slate-200">Urael Church Area</p>
                    <p className="text-[9px] text-slate-500 mt-1">Kazanchis Road</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[9px] font-mono text-slate-600">◀ Bole Road</span>
                    <div className="w-full h-0.5 border-t border-dashed border-slate-700 my-2" />
                    <span className="text-[9px] font-mono text-slate-600">Atlas Junction 🗺️</span>
                  </div>
                  <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl">
                    <p className="font-bold text-slate-200">Bole Medhanialem</p>
                    <p className="text-[9px] text-slate-500 mt-1">Bole Road Aven.</p>
                  </div>
                </div>

                {/* flagship node */}
                <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/30 flex items-center justify-between gap-4">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                      <Landmark className="w-5.5 h-5.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-100">JOY PREMIUM SHOWROOM</h4>
                      <p className="text-[10px] text-amber-500 font-semibold font-mono mt-0.5">Flagship Store Node</p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded uppercase tracking-wider font-mono font-bold">Secure Parking</span>
                </div>

                <p className="text-[10px] text-center text-slate-500 leading-normal">
                  📌 <b>Showroom landmark cue:</b> We are situated on the main Atlas-to-Bole block, directly adjacent to upscale residencies and coffee shops.
                </p>
              </div>
            </div>

            {/* Logistics summary checklist */}
            <div className="border-t border-slate-800/80 pt-6 space-y-4">
              <label className="text-xs uppercase tracking-wider text-slate-400 font-mono font-bold block">White-Glove VIP Services Included:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Heavy Lift Stairs Hauling</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>On-site Calibration & Testing</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Full Certified Parts Backup</span>
                </div>
                <div className="flex items-center gap-2">
                  <Map className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Free Room Area Layout Consultation</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
