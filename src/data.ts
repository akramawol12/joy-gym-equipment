/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, GymBundle, Testimonial } from './types';

export const SHOWOOM_IMAGE = '/src/assets/images/joy_gym_showroom_1780034701860.png';
export const STRENGTH_IMAGE = '/src/assets/images/strength_rig_1780034721941.png';

export const PRODUCTS: Product[] = [
  {
    id: 'treadmill-x9',
    name: 'Joy-Apex X9 Commercial Treadmill',
    category: 'cardio',
    priceETB: 345000,
    specs: ['4.5 HP Next-Gen AC Silent Motor', '22" HD Interactive Touch Screen', '0.8 - 22 km/h Speed Range', 'Acoustic Shock-Absorption Deck'],
    features: ['Live tracking & scenic simulation routes', 'Auto-tilt incline up to 15%', 'Addis Ababa delivery & premium professional calibration', 'Heart-rate telemetry wristbands sync'],
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop',
    description: 'The heavyweight masterpiece of luxury running. Designed with thick vibration-dampening alloy shafts, it offers silent, continuous-power pacing ideal for high-end hotel wellness suites or presidential penthouses in Bole Atlas.',
    inStock: true,
    warrantyYears: 5,
    isBestSeller: true,
    brand: 'Joy Premium'
  },
  {
    id: 'cable-pulley-dual',
    name: 'Joy Titan-Atlas Dual Adjustable Pulley',
    category: 'strength',
    priceETB: 420000,
    specs: ['Dual 100kg Heavy Solid Steel Stacks', '180-Degree Rotating Multi-Position Arms', 'Aviation-Grade Steel High-Tension Cables', 'Anti-Corrosion Matte Obsidian Paint'],
    features: ['Over 40 dynamic kinetic exercises included', 'Magnetic lock selector pins', 'Premium leather grip pull attachments', 'Integrated chin-up/pull-up auxiliary bar'],
    image: SHOWOOM_IMAGE,
    description: 'A masterpiece of functional strength engineering. Dual cable stacks allow for absolute isolated bio-mechanical trajectories, matching muscle contractions precisely. Perfect for boutique physio centers and personal styling hubs.',
    inStock: true,
    warrantyYears: 3,
    isBestSeller: true,
    brand: 'Joy Elite'
  },
  {
    id: 'power-cage-pro',
    name: 'Joy Premium Smart Multi-Functional Power Rack',
    category: 'premium',
    priceETB: 485000,
    specs: ['75x75mm Heavy Gauge Structural Steel Uprights', 'Integrated High-Low Lat Pulley System', 'Laser-Cut Adjustable J-Cups & Spotter Arms', 'Multi-Grip Ergonomic Pull-up Board'],
    features: ['Includes full premium dips station', 'Integrated barbell peg & vertical plate holder storage', 'Compatible with advanced resistance bands', 'Ground bolt stability fixtures'],
    image: STRENGTH_IMAGE,
    description: 'The definitive center-piece of any serious modern garage or luxury gymnasium. This versatile behemoth combines a heavy power cage, a high-low cable pulley station, dip station, and weight storage into one architectural highlight.',
    inStock: true,
    warrantyYears: 5,
    isNew: true,
    brand: 'Joy Premium'
  },
  {
    id: 'airbike-assault',
    name: 'Joy AeroLink Professional HIIT Air Bike',
    category: 'cardio',
    priceETB: 115000,
    specs: ['Heavy-Duty Industrial Polyurethane Fan Wheel', 'Heavy Reinforced Carbon Steel Pedal Crankset', 'High-Contrast LCD Performance Console', 'Sealed Cartridge Bearings Throughout'],
    features: ['Infinite air resistance - matches your physical output', 'Interval program training parameters preloaded', 'Adjustable dynamic-cushion seat with ergonomic support', 'Dual-handle grip for comprehensive upper body pacing'],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    description: 'Engage in absolute calorie-incinerating metabolic workouts. Highly sought after by elite tactical athletics clubs in Addis Ababa, the AeroLink fan bike delivers unlimited exponential resistance utilizing purely air compression.',
    inStock: true,
    warrantyYears: 2,
    isBestSeller: false,
    brand: 'Joy Elite'
  },
  {
    id: 'dumbbell-onyx',
    name: 'Onyx Iron Luxury Solid Dumbbell Set (2.5 - 30kg)',
    category: 'weights',
    priceETB: 295000,
    specs: ['Solid Heavy Polyurethane Matte Protection', 'Deep-Diamond Non-Slip Knurled Steel Handles', 'Dual-Tier Heavy Hex-Steel Storage Tray Rack', 'Premium Calibrated Weight Increments (+/- 1%)'],
    features: ['12 pairs of premium professional dumbbells (2.5kg to 30kg)', 'Hexagonal anti-rolling flat-edge geometry', 'Odour-free premium compound styling', 'Reinforced base-plate protective buffers'],
    image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?q=80&w=600&auto=format&fit=crop',
    description: 'A stunning lineup of elite weight-styling metrics. Designed to withstand millions of continuous heavy drops on thick rubber without shattering, chipping, or vibrating. The classic matte obsidian finish elevates any floor.',
    inStock: true,
    warrantyYears: 3,
    isBestSeller: true,
    brand: 'Joy Premium'
  },
  {
    id: 'kettlebell-set-tower',
    name: 'Joy Cast-Iron Russian Kettlebell Tower Set',
    category: 'weights',
    priceETB: 88000,
    specs: ['6 Heavy Powder-Coated Cast Iron Bells', 'Vertical Space-Saving Heavy Steel A-Frame Tower', 'Color-Coded Handles for Instant Identification', 'Single-Mold Solid Core Cast Steel'],
    features: ['Weights: 8kg, 12kg, 16kg, 20kg, 24kg, 28kg', 'Thick flat base for perfect floor stability', 'Generous wide grip handles for two-handed swings', 'Perfect balance and structural density calibration'],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    description: 'Reclaim floor area with our gorgeous vertical Russian-style kettlebell tower. Perfect for dynamic Core & flow strength routines in upscale homes which prioritize clean aesthetics in Addis Ababa.',
    inStock: true,
    warrantyYears: 2,
    isNew: false,
    brand: 'Joy Elite'
  },
  {
    id: 'elliptical-glide',
    name: 'Joy Summit Glide Commercial Elliptical',
    category: 'cardio',
    priceETB: 265000,
    specs: ['15kg Heavy Rear Inertia Flywheel Combo', 'Silent-Drive Electromagnetic Braking System', '52cm Natural Ergonomic Stride Arc', 'Self-Generating Power Dynamo Grid'],
    features: ['Interactive pulse-rate sensor grips', 'Custom orthopedic cushioned oversized pedals', '20 distinct resistance control tiers', 'Ambient bottle rest & integrated storage drawer'],
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop',
    description: 'Achieve weightless, zero-impact joints conditioning. Utilizing a premium internal self-generator, this commercial-grade elliptical requires zero electrical outlet plugins, making grid fluctuations in Addis Ababa a non-issue.',
    inStock: true,
    warrantyYears: 3,
    brand: 'Matrix Professional'
  },
  {
    id: 'impact-flooring',
    name: 'Joy Acoustic Core Gym Flooring (15-Pack Tiles)',
    category: 'accessories',
    priceETB: 32000,
    specs: ['1m x 1m Heavy SBR High-Density Pure Rubber Tiles', '25mm Sound & Vibration Sub-floor Dampening', 'Anti-Slip Friction Grid-backing Structure', 'Environmentally Friendly Washable Grade'],
    features: ['Interlocking layout tabs included', 'Superior dynamic shock absorption protects heavy sub-flooring', 'Beautiful speckled luxury finish', 'Water-resistant, simple wash cleaning template'],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    description: 'High-density heavy acoustic rubber tiles that protect building slabs and reduce concrete vibration frequencies tremendously, preventing disruption to neighbors. Indispensable for penthouse apartment setups in Atlas.',
    inStock: true,
    warrantyYears: 1,
    brand: 'Joy Elite'
  }
];

export const BUNDLES: GymBundle[] = [
  {
    id: 'bundle-penthouse',
    name: 'Bole Penthouse Elite Suite',
    tagline: 'The Ultimate Compact Luxury Wellness Space',
    description: 'Perfect for VIP residency apartments, presidential villas, and executive suites where premium style and workspace separation are equally valued.',
    idealFor: 'Executive home workspace & private master suites (15 - 25 m²)',
    areaNeededSqM: 18,
    priceETB: 725000,
    badge: 'LUXURY ESSENTIAL',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600&auto=format&fit=crop',
    items: [
      { productName: 'Joy-Apex X9 Commercial Treadmill', qty: 1 },
      { productName: 'Onyx Iron Luxury Solid Dumbbell Set (2.5-25kg)', qty: 1 },
      { productName: 'Joy Cast-Iron Kettlebell Tower Set', qty: 1 },
      { productName: 'Acoustic Core Gym Flooring Tiles', qty: 15 }
    ]
  },
  {
    id: 'bundle-boutique',
    name: 'Atlas Boutique Core Studio',
    tagline: 'Professional Caliber, Compact Footprint',
    description: 'Engage personal training clients with superior biomechanical stimulation. Designed for private trainers, embassies, and luxury hotels looking to deliver high-tier elite programming.',
    idealFor: 'Boutique training studios, high-end clinics & compound gyms (35 - 50 m²)',
    areaNeededSqM: 42,
    priceETB: 1290000,
    badge: 'TRAINER ELITE',
    image: SHOWOOM_IMAGE,
    items: [
      { productName: 'Joy Premium Smart Multi-Functional Power Rack', qty: 1 },
      { productName: 'Joy Titan-Atlas Dual Adjustable Pulley', qty: 1 },
      { productName: 'Joy AeroLink Professional HIIT Air Bike', qty: 1 },
      { productName: 'Onyx Iron Luxury Solid Dumbbell Set (2.5-30kg)', qty: 1 },
      { productName: 'Acoustic Core Gym Flooring Tiles', qty: 40 }
    ]
  },
  {
    id: 'bundle-enterprise',
    name: 'Joy Titan Commercial Club',
    tagline: 'The Gold Standard Club Level Gymnasium Suite',
    description: 'Uncompromising layout designed for elite commercial club use, state agencies, massive real-estate compound amenities, and international standard resorts in Addis Ababa.',
    idealFor: 'Full-Scale Commercial Health Clubs & luxury hotels (80 - 150 m²)',
    areaNeededSqM: 95,
    priceETB: 2790000,
    badge: 'ENTERPRISE CHAMPION',
    image: STRENGTH_IMAGE,
    items: [
      { productName: 'Joy Premium Smart Multi-Functional Power Rack', qty: 2 },
      { productName: 'Joy Titan-Atlas Dual Adjustable Pulley', qty: 2 },
      { productName: 'Joy-Apex X9 Commercial Treadmill', qty: 3 },
      { productName: 'Joy Summit Glide Commercial Elliptical', qty: 2 },
      { productName: 'Joy AeroLink Professional HIIT Air Bike', qty: 2 },
      { productName: 'Onyx Iron Luxury Solid Dumbbell Set (2.5-30kg)', qty: 2 },
      { productName: 'Acoustic Core Gym Flooring Tiles', qty: 100 }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Yared Tadesse',
    role: 'Wellness Director',
    organization: 'Bole Atlas Luxury Residences',
    comment: "The precision of caliber engineering on Joy's machines is unmatched in Addis Ababa. Their white-glove setup crew hauled massive weight stacks to our 14th-floor penthouse effortlessly and aligned everything perfectly. Outstanding durability!",
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 't-2',
    name: 'Tsion Wolde',
    role: 'Co-Founder & Head Coach',
    organization: 'Apex Performance Studio',
    comment: 'We needed custom acoustic dampening rubber tiles and heavy squat cages for our commercial studio at Atlas Junction. Joy Gym Equipment delivered exactly customized steel gauges. Our clients are mind-blown by the smooth pulley sliders.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 't-3',
    name: 'Michael K.',
    role: 'Penthouse Owner',
    organization: 'Bole Atlas District',
    comment: 'Building my private villa gym was a hassle-free premium experience. Choosing the Penthouse Elite suite gave me a unified theme. They handle the complex logistics, and installation is flawless. Phone assistance is highly responsive.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop'
  }
];

export const ADRESS_DETAILS = {
  country: 'Ethiopia',
  city: 'Addis Ababa',
  neighborhood: 'Bole Atlas',
  streetDesc: 'Bole Atlas, near Atlas Junction, Next to premium lifestyle apartments & hotel lane',
  phoneFormatted: '094 669 0038',
  phoneDial: '+251946690038',
  businessHours: 'Monday - Saturday: 8:30 AM - 8:00 PM, Sunday: 10:00 AM - 5:00 PM',
  email: 'info@joygymequipment.com',
  services: [
    'Bole Atlas Showroom Hands-on Consultation',
    'Free Custom 3D Space Allocation Planning',
    'White-Glove Heavy Equipment Hauling & Delivery',
    'On-site Professional Assembly & Torque Alignment',
    '2-to-5 Year Certified Wear Warranty'
  ]
};
