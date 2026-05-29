/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { GymPlanner } from './components/GymPlanner';
import { AdvisorChat } from './components/AdvisorChat';
import { LocationShowcase } from './components/LocationShowcase';
import { QuoteCart } from './components/QuoteCart';
import { LanguageOverlay } from './components/LanguageOverlay';

import { PRODUCTS, BUNDLES, TESTIMONIALS, ADRESS_DETAILS } from './data';
import { Product, CartItem } from './types';
import { 
  ShieldCheck, 
  Phone, 
  Mail, 
  Award, 
  MapPin, 
  Quote, 
  Clock, 
  Check, 
  Star, 
  Sparkles, 
  ChevronRight, 
  Percent, 
  Eye, 
  HeartHandshake 
} from 'lucide-react';

export default function App() {
  // Global cart/quote basket state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  // Custom temporary toast popup states
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Cart operations
  const handleAddToQuote = (product: Product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        showToast(`Increased quantity of: ${product.name}`);
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      showToast(`Added to quote build list: ${product.name}`);
      return [...prevItems, { product, quantity: 1 }];
    });
  };

  const handleAddMultipleToQuote = (products: Product[]) => {
    setCartItems((prevItems) => {
      let updated = [...prevItems];
      products.forEach((prod) => {
        const existing = updated.find((item) => item.product.id === prod.id);
        if (existing) {
          updated = updated.map((item) =>
            item.product.id === prod.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          updated.push({ product: prod, quantity: 1 });
        }
      });
      return updated;
    });
    showToast(`Transferred ${products.length} items to your quotation draft!`);
    setIsCartOpen(true);
  };

  // Add predefined bundle to quote basket
  const handleAddBundleToQuote = (bundleId: string) => {
    const targetBundle = BUNDLES.find(b => b.id === bundleId);
    if (!targetBundle) return;

    // Match string names back to products inside PRODUCTS catalog
    const matchedProducts: Product[] = [];
    targetBundle.items.forEach((item) => {
      const prod = PRODUCTS.find(p => p.name.toLowerCase().includes(item.productName.toLowerCase()) || item.productName.toLowerCase().includes(p.name.toLowerCase()));
      if (prod) {
        // push corresponding times of quantity
        for (let i = 0; i < item.qty; i++) {
          matchedProducts.push(prod);
        }
      }
    });

    if (matchedProducts.length > 0) {
      handleAddMultipleToQuote(matchedProducts);
    } else {
      showToast(`Custom matching bundle units...`);
    }
  };

  const handleUpdateQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast("Item removed from your draft.");
  };

  const handleClearCart = () => {
    setCartItems([]);
    showToast("Quotation build list cleared.");
  };

  // Smooth scroll logic helper
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter products catalog
  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartItemsIds = cartItems.map(item => item.product.id);

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 flex flex-col justify-between selection:bg-amber-500 selection:text-slate-950">
      
      {/* Dynamic Upper Header navigation bar */}
      <Header 
        cartItemCount={cartItemCount}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Floating Interactive Toast notifications */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border-2 border-amber-500/80 text-white py-3.5 px-5 rounded-2xl shadow-2xl flex items-center gap-3 animate-slide-up max-w-sm">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0 animate-spin" />
          <p className="text-xs font-bold leading-normal">{toastMessage}</p>
        </div>
      )}

      {/* Main Hero Showcase */}
      <Hero 
        onExploreCatalog={() => handleScrollToSection('catalog')} 
        onExplorePlanner={() => handleScrollToSection('planner')}
      />

      {/* Dynamic Products Catalog */}
      <section className="py-24 bg-slate-950" id="catalog">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section titles */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-amber-500 font-mono font-bold block">Flagship Inventory</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Premium Gym Equipment Selection
              </h2>
              <p className="text-slate-400 text-sm max-w-xl font-light">
                Explore our elite catalog of professional strength racks, cardio monitors, free weights, and vibration-absorbing rubber matrices, fully warranted and configured.
              </p>
            </div>

            {/* In-stock status flag */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
              <p className="text-slate-300 font-medium font-mono">SHOWOOM STATUS: ACTIVE CALIBRATION</p>
            </div>
          </div>

          {/* Filtering Pills Category */}
          <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-slate-900">
            {[
              { id: 'all', label: 'All Equipment' },
              { id: 'cardio', label: 'Cardio Series' },
              { id: 'strength', label: 'Strength Pulley' },
              { id: 'weights', label: 'Free Weights & Kettlebells' },
              { id: 'premium', label: 'Heavy Power Racks (New)' },
              { id: 'accessories', label: 'Acoustic Accessories' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`py-2 px-4 rounded-xl text-xs font-bold font-sans transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-850 hover:text-white border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onAddToQuote={handleAddToQuote}
                isInQuoteList={cartItemsIds.includes(prod.id)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Preconfigured Bundles Section */}
      <section className="py-24 bg-slate-900 border-y border-slate-950" id="bundles">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-amber-500 font-mono font-bold block">Preconfigured Luxury Collections</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Signature Gym Packages
            </h2>
            <p className="text-slate-400 text-sm font-light">
              We have pre-matched and cost-optimized complete hardware bundles tailored specifically for residential apartments, luxury villas, boutique studios, and large hotel fitness zones.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {BUNDLES.map((bundle) => (
              <div 
                key={bundle.id}
                className="group relative flex flex-col justify-between bg-slate-950 border border-slate-800 p-6 sm:p-8 rounded-3xl hover:border-amber-500/40 transition-all duration-300 shadow-xl"
              >
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 text-[9px] uppercase tracking-wider font-extrabold border border-amber-500/20">
                    {bundle.badge}
                  </span>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-black text-slate-100 group-hover:text-amber-400 transition-colors">
                      {bundle.name}
                    </h3>
                    <p className="text-xs text-amber-500 font-semibold font-mono mt-0.5 uppercase tracking-wider">
                      {bundle.tagline}
                    </p>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed font-light">
                    {bundle.description}
                  </p>

                  <div className="bg-slate-900 p-4 rounded-xl space-y-2 border border-slate-850 text-xs">
                    <p className="text-[10px] font-bold text-slate-500 font-mono uppercase tracking-widest">Ideal Space Requirements</p>
                    <p className="text-slate-200 font-medium">📍 Ideal Area: {bundle.areaNeededSqM} m² ({Math.round(bundle.areaNeededSqM * 10.76)} sq ft)</p>
                    <p className="text-slate-400 text-[11px] font-light mt-1 text-xs">{bundle.idealFor}</p>
                  </div>

                  {/* Included Item lists */}
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-slate-500 font-mono uppercase tracking-widest">Included Equipment Setup</p>
                    <ul className="space-y-2 text-xs text-slate-300">
                      {bundle.items.map((item, idx) => (
                        <li key={idx} className="flex items-center justify-between">
                          <span className="font-semibold">{item.productName}</span>
                          <span className="font-mono text-slate-500 font-semibold bg-slate-900 border border-slate-850 px-2 py-0.5 rounded">x{item.qty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-850 space-y-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs text-slate-500 font-medium">Setup Level:</span>
                    <span className="text-sm font-bold text-amber-500 uppercase font-mono tracking-tight">
                      Bespoke Package Selection
                    </span>
                  </div>

                  <button
                    onClick={() => handleAddBundleToQuote(bundle.id)}
                    className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    id={`bundle-btn-${bundle.id}`}
                  >
                    <span>Import and Add entire Bundle</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Interactive Space Planner Component Section */}
      <GymPlanner onAddMultipleToQuote={handleAddMultipleToQuote} />

      {/* Advisor Bot Section */}
      <AdvisorChat 
        onAddToQuote={handleAddToQuote}
        cartItemsIds={cartItemsIds}
      />

      {/* Testimonials Segment */}
      <section className="py-24 bg-slate-900 border-t border-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-amber-500 font-mono font-bold block">Bole Atlas Testimonials</span>
            <h2 className="text-3xl font-extrabold text-white">Trust From Elite Fitness Centers</h2>
            <p className="text-slate-400 text-sm font-light">
              See what leading luxury wellness managers, performance coaches, and penthouse home builders around Addis Ababa say about our durable equipment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test) => (
              <div 
                key={test.id}
                className="bg-slate-950 border border-slate-800/80 p-6 sm:p-8 rounded-3xl relative flex flex-col justify-between"
              >
                <div className="absolute top-6 right-6 text-slate-800 font-serif text-5xl">“</div>
                
                <div className="space-y-4 relative z-10">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {test.comment}
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-850">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover bg-slate-800"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{test.name}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">{test.role} • <span className="text-amber-500 font-semibold">{test.organization}</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Bole Atlas Showroom Locations */}
      <LocationShowcase />

      {/* Footer Details */}
      <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 text-xs py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            <div className="space-y-4">
              <span className="text-sm font-extrabold text-white tracking-widest uppercase">JOY PREMIUM SHOP</span>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Importing gold standard physical fitness machines and specialized heavy power cages directly to structural specifications in Addis Ababa. Certified setup, calibration, and support.
              </p>
            </div>

            <div className="space-y-4">
              <span className="text-sm font-extrabold text-white tracking-widest uppercase">Bole Atlas Address</span>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                📍 {ADRESS_DETAILS.streetDesc}, {ADRESS_DETAILS.city}, {ADRESS_DETAILS.country}.
              </p>
              <p className="font-extrabold text-amber-400">📞 Phone: {ADRESS_DETAILS.phoneFormatted}</p>
            </div>

            <div className="space-y-4">
              <span className="text-sm font-extrabold text-white tracking-widest uppercase">Legal & Compliance</span>
              <ul className="space-y-2 text-slate-400 text-xs font-light">
                <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Authorized Gym Equipment Importer</li>
                <li className="flex items-center gap-1.5"><HeartHandshake className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Full Certified Wear Parts Stock</li>
              </ul>
            </div>

            <div className="space-y-4">
              <span className="text-sm font-extrabold text-white tracking-widest uppercase">Contact Channels</span>
              <p className="text-xs text-slate-400">Reach the team directly online or dial to book a transport:</p>
              <div className="flex gap-2">
                <a 
                  href={`tel:${ADRESS_DETAILS.phoneDial}`}
                  className="px-4 py-2 bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-xl text-amber-400 font-bold transition-all"
                  id="footer-call-link"
                >
                  Call Us
                </a>
                <a 
                  href="mailto:info@joygymequipment.com"
                  className="px-4 py-2 bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-xl text-slate-200 hover:text-white transition-all"
                  id="footer-email-link"
                >
                  Email Us
                </a>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 font-mono text-[11px]">
            <p>© {new Date().getFullYear()} Joy Premium Fitness Equipment Shop. All Rights Reserved.</p>
            <p>Made with Premium Craftsmanship • Bole Atlas District, Addis Ababa</p>
          </div>

        </div>
      </footer>

      {/* Sliding quote Cart drawer drawer */}
      <QuoteCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Entry language selector overlay screen */}
      <LanguageOverlay />

    </div>
  );
}
