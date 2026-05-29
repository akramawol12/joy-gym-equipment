/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, FileText, Send, CheckCircle2, ChevronRight, Phone, MessageSquare, Copy, ClipboardCheck } from 'lucide-react';
import { CartItem, Product } from '../types';
import { ADRESS_DETAILS } from '../data';

interface QuoteCartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function QuoteCart({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}: QuoteCartProps) {
  // checkout fields
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryArea, setDeliveryArea] = useState('Bole Atlas');
  const [requireInstallation, setRequireInstallation] = useState(true);
  const [notes, setNotes] = useState('');

  // quote results state
  const [compiledQuote, setCompiledQuote] = useState<any>(null);
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen) return null;

  const totalCost = cartItems.reduce((sum, item) => sum + (item.product.priceETB * item.quantity), 0);

  const keyDistricts = [
    'Bole Atlas', 'Bole Medhanialem', 'Kazanchis', 'Old Airport', 'CMC', 'Summit', 'Sarbet', 'Piazza', 'Lebu', 'Other Addis Town'
  ];

  const handleGenerateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phoneNumber.trim()) {
      alert("Please provide name and phone number to draft your showroom quotation.");
      return;
    }

    // compile details
    const referenceId = `JOY-${Math.floor(100000 + Math.random() * 900000)}`;
    const dateFormatted = new Date().toLocaleString();

    setCompiledQuote({
      referenceId,
      date: dateFormatted,
      clientName: fullName,
      phone: phoneNumber,
      deliveryArea,
      requireInstallation,
      notes,
      items: [...cartItems],
      totalCost
    });
  };

  const generateTelegramTemplate = () => {
    if (!compiledQuote) return '';
    let text = `⚡️ *JOY FITNESS GYM SHOWROOM* ⚡️\n`;
    text += `📍 *Bole Atlas, Addis Ababa (0946690038)*\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `📋 *Quotation Ref:* ${compiledQuote.referenceId}\n`;
    text += `📅 *Date:* ${compiledQuote.date}\n\n`;
    text += `👤 *Client Name:* ${compiledQuote.clientName}\n`;
    text += `📞 *Active Phone:* ${compiledQuote.phone}\n`;
    text += `🚛 *Delivery District:* ${compiledQuote.deliveryArea}\n`;
    text += `⚙️ *Installation Assistance:* ${compiledQuote.requireInstallation ? 'REQUIRED (White-Glove)' : 'SELF-ASSEMBLY'}\n`;
    getCompiledNotesIfAny();
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `🛒 *ITEMIZED HARDWARE BUNDLE:*\n`;

    compiledQuote.items.forEach((item: CartItem, index: number) => {
      text += `${index + 1}. ${item.product.name} (x${item.quantity})\n`;
    });

    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `🔥 *Quote Status:* Bespoke Showroom Consultation Required\n\n`;
    text += `📲 _Please forward this docket directly to 094 669 0038 on Telegram or tap to dial to finalize delivery logistics!_`;
    return text;

    function getCompiledNotesIfAny() {
      if (compiledQuote.notes) {
        text += `📝 *Notes:* ${compiledQuote.notes}\n`;
      }
    }
  };

  const handleCopyClipboard = () => {
    const textToCopy = generateTelegramTemplate();
    navigator.clipboard.writeText(textToCopy).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end" id="quote-drawer-container">
      {/* Dark Overlay backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Stage Panel */}
      <div className="relative w-full max-w-lg bg-slate-900 border-l border-slate-800 text-white shadow-2xl h-full flex flex-col justify-between z-10 animate-slide-left">
        
        {/* Header Drawer */}
        <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-950 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/25">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-100">Bole Showroom Quote Builder</h3>
              <p className="text-[10px] text-slate-400">Zero Obligation • Direct Invoicing</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-slate-800 hover:border-slate-700 hover:text-red-400 transition-colors cursor-pointer"
            id="close-quote-drawer-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Stage Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-8 custom-scrollbar">
          
          {compiledQuote ? (
            /* PRINTABLE / COPYABLE INVOICE SUMMARY ROUTE */
            <div className="space-y-6 animate-fade-in">
              <div className="p-6 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-5 shadow-inner relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rotate-45 transform translate-x-8 -translate-y-8" />
                
                {/* Visual success notice */}
                <div className="flex items-center gap-2.5 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                  <div>
                    <h4 className="text-sm font-extrabold uppercase tracking-wide">Quotation Form Compiled</h4>
                    <p className="text-[10px] text-slate-400">Reference: {compiledQuote.referenceId}</p>
                  </div>
                </div>

                <div className="border-t border-slate-800/80 pt-4 space-y-3 text-xs">
                  <div className="flex justify-between"><span className="text-slate-500">Date Logged:</span><span className="font-mono text-slate-300">{compiledQuote.date}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Bole Showroom Code:</span><span className="font-mono text-amber-400 font-bold">JOY-ATLAS-MAIN</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Client Name:</span><span className="font-semibold text-slate-200">{compiledQuote.clientName}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Contact Number:</span><span className="font-mono font-bold text-slate-200">{compiledQuote.phone}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">HQ Setup Area:</span><span className="text-slate-200 font-semibold">{compiledQuote.deliveryArea} / Addis</span></div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Assembly Status:</span>
                    <span className={`px-2 py-0.2 rounded text-[10px] uppercase font-bold ${compiledQuote.requireInstallation ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-slate-800 text-slate-400'}`}>
                      {compiledQuote.requireInstallation ? 'White-Glove Assembly Req.' : 'Self Assembly'}
                    </span>
                  </div>
                </div>

                {/* Items layout stack */}
                <div className="border-t border-slate-800/80 pt-4 space-y-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Hardware Items</p>
                  <table className="w-full text-xs text-left">
                    <tbody>
                      {compiledQuote.items.map((item: CartItem, idx: number) => (
                        <tr key={idx} className="border-b border-slate-900 last:border-b-0">
                          <td className="py-2 text-slate-300 font-semibold truncate max-w-[180px]">
                            {item.product.name} <span className="text-slate-500 font-normal">x{item.quantity}</span>
                          </td>
                          <td className="py-2 text-right font-mono text-amber-500 font-semibold">
                            Bespoke Import
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Final sum */}
                <div className="border-t border-slate-800 pt-4 flex justify-between items-baseline">
                  <span className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Showroom Status:</span>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20">
                    Bespoke Quote Requested
                  </span>
                </div>
              </div>

              {/* ACTION: Telegram copier & Phone Direct links */}
              <div className="space-y-3">
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  To complete your booking, secure imported items, or coordinate on-site measurement site-consultations, forward this list to our showroom on Telegram!
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleCopyClipboard}
                    className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold font-sans flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isCopied 
                        ? 'bg-emerald-500 text-slate-950 font-extrabold' 
                        : 'bg-slate-800 border border-slate-700 hover:border-amber-400 text-white'
                    }`}
                    id="copy-telegram-format-btn"
                  >
                    {isCopied ? (
                      <>
                        <ClipboardCheck className="w-4 h-4 text-slate-950" />
                        <span>Copy success!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-amber-500" />
                        <span>Copy Telegram Format</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`tel:${ADRESS_DETAILS.phoneDial}`}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-all text-center"
                    id="call-instant-confirm-btn"
                  >
                    <Phone className="w-4 h-4 blink-anim" />
                    <span>Call Showroom Conf.</span>
                  </a>
                </div>

                <div className="pt-4 text-center">
                  <button
                    onClick={() => {
                      setCompiledQuote(null);
                    }}
                    className="text-[11px] text-slate-500 hover:text-slate-300 underline font-mono cursor-pointer"
                  >
                    Modify Form & Re-generate
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* PRIMARY BASKET AND BUILDER FORM LIST ROUTE */
            <div className="space-y-6">
              
              {/* Item lists */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <p className="text-xs uppercase font-extrabold text-slate-400 tracking-wider font-mono">Selected Items ({cartItems.length})</p>
                  {cartItems.length > 0 && (
                    <button
                      onClick={onClearCart}
                      className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Clear All
                    </button>
                  )}
                </div>

                {cartItems.length === 0 ? (
                  <div className="text-center p-8 bg-slate-950/40 rounded-2xl border border-slate-800 border-dashed space-y-3">
                    <Trash2 className="w-8 h-8 text-slate-600 mx-auto opacity-40" />
                    <p className="text-xs text-slate-400">Your quotation build list is currently empty.</p>
                    <button 
                      onClick={onClose}
                      className="text-xs text-amber-400 font-bold hover:underline"
                    >
                      Explore Showroom Equipment →
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1 select-none custom-scrollbar">
                    {cartItems.map((item) => (
                      <div 
                        key={item.product.id}
                        className="flex items-center gap-3 p-3 bg-slate-950/60 rounded-xl border border-slate-800"
                        id={`cart-item-${item.product.id}`}
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-cover bg-slate-950 border border-slate-900 shrink-0"
                        />
                        <div className="flex-1 truncate">
                          <h4 className="text-xs font-bold text-slate-200 truncate">{item.product.name}</h4>
                          <p className="text-[10px] text-amber-500 font-bold font-mono mt-0.5">
                            Bespoke Import
                          </p>
                        </div>

                        {/* Qty modifiers */}
                        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-1">
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-extrabold font-mono text-white">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Delete single item */}
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1.5 text-slate-500 hover:text-red-400 cursor-pointer"
                          id={`del-cart-item-${item.product.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cartItems.length > 0 && (
                /* CHECKOUT SUBMISSION FORM */
                <form onSubmit={handleGenerateQuote} className="border-t border-slate-800 pt-6 space-y-4">
                  <p className="text-xs uppercase font-extrabold text-slate-400 tracking-wider font-mono">Quotation Logistics Specification</p>
                  
                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-300 uppercase block">Your Full Name <span className="text-red-400">*</span></label>
                    <input
                      required
                      type="text"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
                      placeholder="e.g., Alazar Tesfaye"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      id="quote-full-name"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-300 uppercase block">Active Phone Number (Addis) <span className="text-red-400">*</span></label>
                    <input
                      required
                      type="tel"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                      placeholder="e.g., 094 669 0038"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      id="quote-phone-number"
                    />
                  </div>

                  {/* Delivery Location selector */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-300 uppercase block">Delivery District</label>
                      <select
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                        value={deliveryArea}
                        onChange={(e) => setDeliveryArea(e.target.value)}
                        id="quote-delivery-district"
                      >
                        {keyDistricts.map((area) => (
                          <option key={area} value={area}>{area}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-300 uppercase block flex items-center gap-1">Gym Installation</label>
                      <div className="flex items-center h-10 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl select-none cursor-pointer" onClick={() => setRequireInstallation(!requireInstallation)}>
                        <input
                          type="checkbox"
                          className="accent-amber-500 rounded cursor-pointer"
                          checked={requireInstallation}
                          onChange={(e) => setRequireInstallation(e.target.checked)}
                          id="quote-installation-req"
                        />
                        <span className="text-[11px] text-slate-300 font-semibold ml-2">Request Setup</span>
                      </div>
                    </div>
                  </div>

                  {/* Client Notes */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-300 uppercase block">Special Access Notes / Custom Specs</label>
                    <textarea
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500 h-16 resize-none"
                      placeholder="e.g., Fits standard bedroom doors; need assembly on 3rd floor..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      id="quote-notes"
                    />
                  </div>

                  {/* Submit checkout CTA button */}
                  <button
                    type="submit"
                    className="w-full py-4 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-extrabold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10"
                    id="submit-quote-form"
                  >
                    <span>Generate Showroom Invoice Summary</span>
                    <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                  </button>

                </form>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
