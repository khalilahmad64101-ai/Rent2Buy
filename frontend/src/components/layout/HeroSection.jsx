import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Sprout, Zap, RefreshCw } from 'lucide-react';

const SPECIFICATIONS = [
  {
    name: 'Audi E-Tron Electric SUV',
    desc: 'Routine services, inspections, MOT certificates, road taxes, and 24/7 personal emergency roadside assistance are fully integrated.',
  },
  {
    name: 'BMW M4 Competition Coupe',
    desc: 'High-octane straight-six power engineering, elegant carbon design profiles, premium comfort controls, and simple rent-to-own tracking logs.',
  },
  {
    name: 'Tesla Model 3 Highland EV',
    desc: 'Ultra aerodynamic body design, custom dual-motor zero emission layout, native home charging integration, and standard autopilot assistance.',
  }
];

export function HeroSection({
  title = <>Innovation<br />In Motion</>,
  subtitle = "Discover unparalleled performance and sustainability with our electric & hybrid custom rent-to-own automotive fleet.",
  badge = "Future At Hand",
  showCta = true,
  ctaText = "Explore Now",
  ctaLink = "/cars"
}) {
  const [activeSpecIndex, setActiveSpecIndex] = useState(0);

  const rotateSpec = () => {
    setActiveSpecIndex((prev) => (prev + 1) % SPECIFICATIONS.length);
  };

  return (
    <section className="relative bg-[#080B12] text-white overflow-hidden pt-12 lg:pt-20 border-b border-gray-950 font-sans" id="premium-fluid-hero">
      {/* Absolute dark high-tech background grids & glowing ambient blobs */}
      <div className="absolute inset-0 bg-[#080B12] bg-[linear-gradient(to_right,#1e293b26_1px,transparent_1px),linear-gradient(to_bottom,#1e293b26_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      <div className="absolute -top-48 left-1/3 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/10 pointer-events-none blur-[120px]"></div>
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#CDA275]/5 pointer-events-none blur-[100px]"></div>

      {/* Dotted target orbit guidelines exactly as shown in screenshot */}
      <div className="absolute border border-dashed border-slate-850/40 rounded-full w-[400px] h-[400px] lg:w-[480px] lg:h-[480px] -right-16 lg:right-16 top-1/2 -translate-y-1/2 pointer-events-none z-0"></div>
      <div className="absolute border border-dashed border-slate-900/30 rounded-full w-[600px] h-[600px] lg:w-[720px] lg:h-[720px] -right-32 lg:-right-10 top-1/2 -translate-y-1/2 pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-1 items-center pb-12 lg:pb-16">
          
          {/* Left Hero Content Section */}
          <div className="lg:col-span-6 space-y-2">
            
            {/* Top Cyan tag badge */}
            <div className="inline-block text-[#00E5FF] font-black text-[10.5px] tracking-[0.2em]   px-3.5 py-1 bg-[#00E5FF]/5 border border-[#00E5FF]/20 rounded-md shadow-xs" id="cyan-future-tag">
              {badge}
            </div>

            {/* Huge display text */}
            <h1 className="font-sans font-black text-white text-5xl sm:text-6xl lg:text-[76px] leading-[0.95] tracking-tight  " id="hero-display-heading">
              {title}
            </h1>

            {/* Subtitle paragraph description */}
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-md font-sans font-medium" id="hero-subtitle">
              {subtitle}
            </p>

            {/* Custom Explore CTA Pill with black arrow inside */}
            {showCta && (
              <div className="pt-2">
                <Link
                  to={ctaLink}
                  className="inline-flex items-center gap-4 bg-white hover:bg-slate-100 text-[#080B12] font-black text-xs tracking-[0.2em]   rounded-xl pl-6.5 pr-3 py-3 shadow-lg transition-transform hover:-translate-y-0.5 duration-200 group"
                  id="explore-pill-cta"
                >
                  <span>{ctaText}</span>
                  <span className="flex items-center justify-center bg-[#080B12] text-white rounded-full p-2 group-hover:bg-[#2563EB] transition-colors">
                    <ChevronRight className="w-4.5 h-4.5" />
                  </span>
                </Link>
              </div>
            )}

            {/* Active Model spec sliding component on bottom-left */}
            <div className="border-t border-slate-800/50 pt-4 mt-4 space-y-2 max-w-sm">
              <span className="text-[10.5px] font-black text-[#CDA275] tracking-[0.2em]   block">
                Active Model Specification
              </span>
              <h4 className="text-base sm:text-lg font-black text-white   tracking-wide transition-all duration-300">
                {SPECIFICATIONS[activeSpecIndex].name}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed min-h-[48px] transition-all duration-300">
                {SPECIFICATIONS[activeSpecIndex].desc}
              </p>

              {/* Specification Dot Indicators */}
              <div className="flex items-center gap-2 pt-2">
                {SPECIFICATIONS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSpecIndex(idx)}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${
                      activeSpecIndex === idx ? 'w-2.5 h-2.5 bg-white' : 'w-1.5 h-1.5 bg-slate-600 hover:bg-slate-450'
                    }`}
                    aria-label={`Select Spec Model ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* Right Hero High-Fidelity Graphics Panel & Badges */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center" id="hero-graphics-wrap">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg z-10 my-6">
              
              {/* Outer soft shadow ellipse behind car */}
              <div className="absolute -bottom-2 inset-x-4 h-8 bg-black/60 rounded-full blur-xl pointer-events-none z-0"></div>

              {/* Main vehicle display */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 border border-white/5 z-20">
                <img
                  src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80"
                  alt="Premium Luxury Red Coupe"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover transform scale-100 hover:scale-[1.03] transition-transform duration-500 rounded-2xl cursor-pointer"
                  onClick={rotateSpec}
                />
              </div>

              {/* Tap to rotate vehicle interaction trigger */}
              <button
                onClick={rotateSpec}
                className="flex items-center justify-center gap-2 mx-auto px-4.5 py-2 bg-black/75 backdrop-blur-md rounded-full text-[10.5px] font-black tracking-widest text-[#CDA275] hover:text-white border border-white/10 mt-5 transition-all shadow-lg hover:bg-slate-900 group"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#00E5FF] group-hover:rotate-180 transition-transform duration-500" />
                <span>Tap To Rotate Vehicle View</span>
              </button>

              {/* FLOATING BADGE 1: 5-Star Rating (Top Left) */}
              <div className="absolute -left-4 sm:-left-8 -top-4 bg-[#080B12]/95 backdrop-blur-md border border-white/10 p-4.5 rounded-xl w-44 z-30 shadow-2xl transition-all hover:translate-y-0.5 duration-200">
                <div className="flex gap-1.5 mb-2">
                  <span className="px-2 py-0.5 bg-white text-black text-[9px] font-black tracking-wider   rounded">
                    Ratting
                  </span>
                  <span className="px-2 py-0.5 bg-transparent border border-gray-800 text-gray-400 text-[9px] font-black tracking-wider   rounded">
                    Range
                  </span>
                </div>
                <div className="flex gap-0.5 text-[#CDA275] text-xs my-1.5 font-sans">
                  ★★★★★
                </div>
                <h5 className="text-[10px] font-black text-white   tracking-wider block">
                  5 Star Safety Rating
                </h5>
                <p className="text-[9px] text-gray-400 leading-snug mt-1 font-sans">
                  Committed to your absolute regulatory & road protection.
                </p>
              </div>

              {/* FLOATING BADGE 2: Zero Emissions Sprout (Middle Right) */}
              <div className="absolute -right-4 sm:-right-8 top-12 bg-[#080B12]/95 backdrop-blur-md border border-white/10 p-4 py-3.5 rounded-xl w-[190px] z-30 shadow-2xl flex items-center gap-2.5 transition-all hover:-translate-y-0.5 duration-200">
                <span className="p-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md shrink-0">
                  <Sprout className="w-4 h-4" />
                </span>
                <div>
                  <h5 className="text-[10.5px] font-black text-white   tracking-wider block leading-none">
                    Zero Emissions
                  </h5>
                  <p className="text-[9px] text-gray-400 leading-snug mt-1 font-sans">
                    Driving cleaner, healthier pathways for all commuters.
                  </p>
                </div>
              </div>

              {/* FLOATING BADGE 3: 98% Quick Charge Lightning (Bottom Right) */}
              <div className="absolute -right-2 sm:-right-4 -bottom-6 bg-[#080B12]/95 backdrop-blur-md border border-white/10 p-4 py-3.5 rounded-xl w-[200px] z-30 shadow-2xl flex items-center gap-2.5 transition-all hover:-translate-y-0.5 duration-200">
                <span className="p-2 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-lg shrink-0">
                  <Zap className="w-4 h-4" />
                </span>
                <div>
                  <h5 className="text-[10.5px] font-black text-white   tracking-wider block leading-none">
                    98% Quick Charge
                  </h5>
                  <p className="text-[9px] text-gray-400 leading-snug mt-1 font-sans">
                    Quick recharge cycles, leaving more active time for your business.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Blue checked benefits footer bar */}
      <div className="w-full border-t border-white/5 bg-[#05070C]/90 py-5.5 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-y-4 gap-x-6 text-center">
            
            <div className="flex items-center gap-2 mx-auto sm:mx-0">
              <span className="text-[#2563EB] font-sans font-black text-xs">✓</span>
              <span className="text-[10.5px] font-black text-white tracking-[0.2em]  ">
                Direct Owner Ship
              </span>
            </div>

            <div className="flex items-center gap-2 mx-auto sm:mx-0">
              <span className="text-[#2563EB] font-sans font-black text-xs">✓</span>
              <span className="text-[10.5px] font-black text-white tracking-[0.2em]  ">
                Option To Swap Models
              </span>
            </div>

            <div className="flex items-center gap-2 mx-auto sm:mx-0">
              <span className="text-[#2563EB] font-sans font-black text-xs">✓</span>
              <span className="text-[10.5px] font-black text-white tracking-[0.2em]  ">
                Fair Prescreening
              </span>
            </div>

            <div className="flex items-center gap-2 mx-auto sm:mx-0">
              <span className="text-[#2563EB] font-sans font-black text-xs">✓</span>
              <span className="text-[10.5px] font-black text-white tracking-[0.2em]  ">
                Road Tax Included
              </span>
            </div>

            <div className="flex items-center gap-2 mx-auto sm:mx-0">
              <span className="text-[#2563EB] font-sans font-black text-xs">✓</span>
              <span className="text-[10.5px] font-black text-white tracking-[0.2em]  ">
                Comprehensive Road Rescue
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}