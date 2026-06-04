import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { CarCard } from '../components/cars/CarCard';
import { Loader } from '../components/ui/Loader';
import { Button } from '../components/ui/Button';
import { HeroSection } from '../components/layout/HeroSection';
import { 
  ShieldCheck, 
  Sparkles, 
  TrendingUp, 
  Key, 
  Calendar, 
  RotateCcw, 
  ThumbsUp, 
  ChevronRight, 
  UserCheck, 
  Star, 
  Quote,
  Bluetooth,
  Gauge,
  Target,
  Fuel,
  Wind,
  Coins,
  Contact,
  MapPin,
  Camera,
  Briefcase
} from 'lucide-react';

export function Home() {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.cars.list()
      .then((data) => {
        setFeaturedCars(data.slice(0, 6));
      })
      .catch((err) => console.error('Error fetching featured cars:', err))
      .finally(() => setLoading(false));
  }, []);

  const steps = [
    {
      icon: Key,
      title: '1. Select Your Vehicle',
      description: 'Explore our fleet of pristine city hatchbacks, family diesel models, and eco hybrids, ready and licensed.'
    },
    {
      icon: UserCheck,
      title: '2. Underwriting Check',
      description: 'Submit your driving licence and proof of address. No complex or penalizing credit scoring barriers!'
    },
    {
      icon: Calendar,
      title: '3. Weekly Drive & Buy',
      description: 'Drive away with servicing and insurance cover covered on simple weekly lease payments towards buying.'
    }
  ];

  return (
    <div className="space-y-16 pb-16" id="home-page-view">
      {/* High Fidelity Reusable Hero Section matching visual target 100% */}
     <HeroSection
        title={<>Innovation<br />In Motion</>}
        subtitle="Discover unparalleled performance and sustainability with our electric & hybrid custom rent-to-own automotive fleet."
        badge="Future At Hand"
        showCta={true}
        ctaText="Explore Now"
        ctaLink="/cars"
      />

      {/* Featured Fleet Vehicles Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="featured-fleet">
        <div className="text-center space-y-3 mb-10">
          <h2 className="font-sans font-bold text-3xl text-gray-950 tracking-tight">Our Highlighted Fleet Listings</h2>
          <p className="text-sm text-gray-500 max-w-xl mx-auto">
            Ready-to-drive, fully maintained vehicles complete with inclusive maintenance, PCO readiness, and licensing.
          </p>
        </div>

        {loading ? (
          <Loader label="Reading recent stock data..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}

        <div className="text-center mt-8 font-sans">
          <Link to="/cars">
            <Button variant="secondary" size="md">
              Explore Entire Stock Catalog ({featuredCars.length}+ Vehicles)
            </Button>
          </Link>
        </div>
      </section>

      {/* 2. Integrated Vehicle Features Section */}
      <section className="bg-slate-950 mx-auto px-4 sm:px-6 lg:px-4 py-16 font-sans" id="home-vehicle-features">
        <div className=" text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:16px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
          
          <div className="relative z-10 text-center max-w-2xl mx-auto space-y-3 mb-10">
            <span className="text-[10px] font-black text-[#CDA275] uppercase tracking-widest block font-mono">Premium Conveniences</span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-none">
              High-Spec Vehicle Features
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed font-light">
              Our fleet delivers premium convenience and low emissions. Experience a superior level of comfort with modern technology built into every rent-to-buy car.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { title: 'Bluetooth Connectivity', icon: Bluetooth, desc: 'Seamless hands-free audio streaming' },
              { title: 'Cruise Control', icon: Gauge, desc: 'Stress-free highway commuting' },
              { title: 'Parking Sensors', icon: Target, desc: 'Effortless tight maneuvering guide' },
              { title: 'Fuel Efficient Vehicles', icon: Fuel, desc: 'Eco-hybrids and low running cost' },
              { title: 'Climate Control', icon: Wind, desc: 'Perfect digital temperature adjustment' },
              { title: 'Low Running Costs', icon: Coins, desc: 'Direct savings on long-term vehicle usage' }
            ].map((feat, index) => {
              const IconComp = feat.icon;
              return (
                <div key={index} className="p-4 bg-white/5 border border-white/10 rounded-xl flex flex-col items-center text-center space-y-3 hover:border-[#CDA275] hover:bg-white/10 transition-all duration-300">
                  <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-lg">
                    <IconComp className="w-5 h-5 text-[#CDA275]" />
                  </div>
                  <div className="space-y-1 bg-transparent">
                    <span className="text-xs font-sans font-black leading-tight block text-white">{feat.title}</span>
                    <span className="text-[9px] text-slate-400 font-sans leading-normal block">{feat.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mechanics Explanation: How it works */}
      <section className="relative bg-gradient-to-b from-white to-gray-50 py-16 overflow-hidden" id="mechanics-how">
        {/* Modern grid background decoration */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center space-y-2 mb-10">
            <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-100/80">
              Direct Route to Ownership
            </div>
            <h2 className="font-sans font-black text-4xl text-gray-950 tracking-tight sm:text-5xl">
              How Rent-to-Buy Works
            </h2>
            <p className="text-sm sm:text-base text-gray-500 max-w-2xl mx-auto leading-relaxed">
              We make vehicle ownership stress-free and immediate. Our three steps bypass major bank financing limits.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
            {/* Horizontal progress/connector line shown on large screens */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-dashed bg-gray-200 -translate-y-12 z-0"></div>

            {steps.map((st, index) => {
              const IconComp = st.icon;
              return (
                <div 
                  key={index} 
                  className="group relative bg-white p-8 rounded-2xl border border-gray-150/80 hover:border-indigo-200 flex flex-col items-start text-left space-y-6 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-350 z-10" 
                  id={`step-${index}`}
                >
                  {/* Backdrop Giant Number for premium modern editorial look */}
                  <span className="absolute top-4 right-6 text-7xl font-sans font-black text-slate-100 group-hover:text-indigo-50/70 select-none transition-colors duration-300 leading-none">
                    0{index + 1}
                  </span>

                  {/* Icon with interactive badge background */}
                  <div className="p-4 bg-slate-50 text-slate-700 group-hover:bg-indigo-600 group-hover:text-white rounded-2xl transition-all duration-300 shadow-sm shadow-slate-100 group-hover:shadow-lg group-hover:shadow-indigo-600/20">
                    <IconComp className="w-7 h-7 stroke-[1.5] transition-transform duration-300 group-hover:rotate-6" />
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-bold text-indigo-600 block tracking-wider uppercase">Stage {index + 1}</span>
                    <h3 className="font-sans font-black text-lg text-gray-950 tracking-tight group-hover:text-indigo-650 transition-colors">
                      {st.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed font-sans">
                      {st.description}
                    </p>
                  </div>
                  
                  {/* Subtle lower accent indicator */}
                  <div className="w-8 h-1 bg-gray-100 group-hover:w-full group-hover:bg-indigo-600 rounded-full transition-all duration-350"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Documents Required Section */}
      <section className="bg-white py-12 border-y border-gray-100 font-sans" id="home-required-documents">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest block font-mono">Verification Checklist</span>
            <h2 className="text-3xl font-black text-slate-950 tracking-tight leading-none sm:text-4xl">
              Required Documents
            </h2>
            <p className="text-sm text-gray-500 font-sans leading-relaxed font-light">
              We make the rent-to-buy boarding checklist simple. Prepare these items to get verified and approved within days.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Driving Licence',
                desc: 'Valid photo-card UK driving licence (both front and back). Includes active PCO license context if applicable.',
                icon: Contact
              },
              {
                title: 'Proof Of Address',
                desc: 'Two separate utility statements or bank papers issued within the last 3 months verifying address details.',
                icon: MapPin
              },
              {
                title: 'Photo ID',
                desc: 'Biometric selfie scan matched with your photocard for instant digital verification with zero delays.',
                icon: Camera
              },
              {
                title: 'Employment Information',
                desc: 'Consistent driver earning invoices, direct transaction histories, or proof of active gig partner profile.',
                icon: Briefcase
              }
            ].map((doc, index) => {
              const DocIcon = doc.icon;
              return (
                <div 
                  key={index} 
                  className="p-6 bg-slate-50/60 rounded-2xl border border-gray-150 hover:border-indigo-400 group transition-all duration-300 hover:shadow-lg flex flex-col space-y-4"
                >
                  <div className="p-3 bg-white text-slate-700 group-hover:bg-[#111A2E] group-hover:text-[#CDA275] rounded-xl self-start transition-all duration-300 shadow-xs">
                    <DocIcon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 bg-transparent">
                    <h4 className="font-sans font-black text-slate-900 text-sm">
                      {doc.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-sans leading-relaxed font-light">
                      {doc.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highlight Testimonials / Perks layout */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 select-none" id="perks-overview">
        {/* Modern radial blob blur decorations */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-indigo-50/50 rounded-full blur-3xl -z-10"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Block: Content & Modern Feature Cards */}
          <div className="lg:col-span-7 space-y-2">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-100/80">
                Premium Fleet Operations
              </div>
              <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-950 tracking-tight leading-none">
                Why Choose Rent2Buy Fleet?
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed font-sans max-w-2xl">
                Our brokerage is structured to provide flexible terms, absolute underwriting simplicity, and a genuine customer-centered transition into ownership. We carry fully ready stocks with all parameters included.
              </p>
            </div>
            
            {/* Elegant, interactive horizontal features */}
            <div className="space-y-4">
              {[
                {
                  icon: TrendingUp,
                  title: 'Ownership Contribution',
                  desc: 'Every weekly payment is structured to build lease contributions towards owning the title of the car.'
                },
                {
                  icon: RotateCcw,
                  title: 'Zero Repair Stress Policies',
                  desc: 'Servicing, major maintenance, MOT, and manufacturer warranty reviews are organized and managed by Rent2Buy Agents.'
                },
                {
                  icon: ThumbsUp,
                  title: 'Underwriting Harmony',
                  desc: 'We review driving licencing, current wage profile, and verify secure, direct banking instead of penalizing historical defaults.'
                }
              ].map((perk, pIdx) => {
                const PerkIcon = perk.icon;
                return (
                  <div 
                    key={pIdx}
                    className="group flex gap-4 p-5 bg-white border border-gray-150/80 hover:border-indigo-250 hover:shadow-md rounded-2xl transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Hover indicator bar */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-300"></div>
                    
                    {/* Icon container */}
                    <div className="shrink-0 p-3 bg-slate-50 text-slate-700 group-hover:bg-indigo-50 group-hover:text-indigo-600 rounded-xl transition-all duration-300">
                      <PerkIcon className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    
                    {/* Text block */}
                    <div className="space-y-1">
                      <h4 className="font-sans font-black text-sm text-gray-950 group-hover:text-indigo-650 transition-colors">
                        {perk.title}
                      </h4>
                      <p className="text-xs text-gray-500 leading-relaxed font-sans">
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Block: High-Contrast Immersive Callout Banner */}
          <div className="lg:col-span-5">
            <div className="relative bg-slate-950 text-white rounded-3xl p-8 sm:p-10 overflow-hidden shadow-xl border border-slate-850 group hover:shadow-2xl transition-all duration-300" id="perks-cta-banner">
              {/* Mesh background and modern geometric highlight */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-600/35 via-transparent to-transparent"></div>
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-550/10 rounded-full blur-2xl group-hover:bg-indigo-550/15 transition-colors duration-500"></div>
              
              <div className="relative z-10 space-y-8">
                {/* Header elements */}
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-400 tracking-wider uppercase bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                    Immediate Stock Drive
                  </div>
                  <h3 className="font-sans font-black text-2xl sm:text-3xl tracking-tight text-white leading-tight">
                    Ready to Underwrite Your License?
                  </h3>
                </div>

                {/* Body decriptions */}
                <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">
                  Get an eligibility decision in minutes. Select a Hatchback, Sedan, or Eco vehicle from stock and complete the simple document review portal.
                </p>

                {/* Interaction Button */}
                <div className="pt-2">
                  <Link to="/apply" className="block w-full">
                    <Button variant="accent" size="lg" className="w-full font-bold group-hover:shadow-lg group-hover:shadow-indigo-500/10 flex items-center justify-center gap-2 hover:translate-x-0.5 transition-all">
                      Start License Application
                      <ChevronRight className="w-4 h-4 text-indigo-100 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>

                {/* Extra Trust factor badge */}
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono border-t border-white/5 pt-4">
                  <span className="text-indigo-400 font-bold">✓</span> Direct Decision Brokerage
                  <span className="text-slate-600">•</span>
                  <span>100% Secure Portal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Modern High-End Premium Testimonial Section */}
      <section className="bg-white pt-16 relative overflow-hidden text-slate-900 border-t border-gray-100" id="driver-testimonials-section">
        {/* Abstract pattern backdrops */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-50/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-550/5 rounded-full blur-3xl"></div>

        <div className="relative max-w-6xl mx-auto px-6 lg:px-12 z-10 space-y-6">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-750 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-100/80">
              Voice of Our Members
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-4xl tracking-tight text-slate-950">
              Testimonials From Drivers
            </h2>
            <p className="text-sm text-slate-550 font-sans leading-relaxed">
              We make vehicle ownership stress-free. See how independent contractors, private hirers, and daily commutants found their true path to auto ownership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Jameson Lee',
                role: 'PCO Partner, London',
                quote: "Rent2Buy completely changed my business! Standard UK dealerships rejected me due to minor credit history issues, but their underwriting check was stress-free. I paid my deposit, and within days I was driving my approved hybrid.",
                image: "https://admin.netlawman.com/uploads/article/original/driving-work-great-britain-uk.jpg",
              },
              {
                name: 'Madison',
                role: 'Private Lease Client',
                quote: "As an independent contractor, buying a car through conventional loans is a nightmare. This rent-to-buy lease has been absolutely seamless. Weekly payments are predictable and cover essential servicing and road maintenance too!",
                image: "https://www.leasys.com/international/uk/blog/271850/image-thumb__271850__default/new-driver%20rules.jpg",
              },
              {
                name: 'Heather',
                role: 'Courier Partner',
                quote: "Highly recommended for drivers wanting a real path to auto ownership. Excellent support desk, straightforward online dashboard, and pristine fleet quality. Driving towards full contract completion now with 100% confidence.",
                image: "https://i.guim.co.uk/img/media/ac9bb8cc6b8dad151a8d0a74ef2f272271013b7f/234_638_5244_3146/master/5244.jpg?width=1200&quality=85&auto=format&fit=max&s=3aeb009050b2b7ac85f1103af4025a79",
              }
            ].map((t, index) => (
              <div 
                key={index} 
                className="relative bg-white border border-gray-150 p-8 rounded-2xl flex flex-col justify-between space-y-6 hover:border-indigo-400 hover:bg-slate-50/20 transition-all duration-300 hover:shadow-xl group"
              >
                {/* Accent line top */}
                <div className="absolute top-0 left-8 right-8 h-1 bg-indigo-650 rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="space-y-4">
                  {/* Rating Stars & Quote Icon */}
                  <div className="flex justify-between items-center">
                    <div className="flex text-amber-500 gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-current stroke-none" />
                      ))}
                    </div>
                    <Quote className="w-7 h-7 text-indigo-100 group-hover:text-indigo-200 transition-colors duration-300" />
                  </div>

                  <p className="text-slate-600 text-xs sm:text-xs leading-relaxed font-sans italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-4 border-t border-gray-100 pt-5">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gray-200">
                    <img 
                      src={t.image} 
                      alt={t.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <h4 className="font-sans font-black text-sm text-slate-900 group-hover:text-indigo-650 transition-colors leading-none">
                      {t.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono mt-1.5 block">
                      {t.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
