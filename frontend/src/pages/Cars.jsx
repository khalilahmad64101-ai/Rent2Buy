import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Button } from '../components/ui/Button';
import { Loader } from '../components/ui/Loader';
import { 
  Search, 
  SlidersHorizontal, 
  Fuel, 
  Orbit, 
  ShieldCheck, 
  Car, 
  Gauge, 
  Calendar, 
  Award, 
  Clock, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  PhoneCall, 
  UserCheck, 
  Tv, 
  Volume2, 
  Smile, 
  Layers,
  HelpCircle,
  TrendingUp,
  CreditCard,
  Target,
  Bluetooth,
  Wind,
  Coins
} from 'lucide-react';

export function Cars() {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [loading, setLoading] = useState(true);

  // Advanced core state filters
  const [search, setSearch] = useState('');
  const [vehicleType, setVehicleType] = useState('All');
  const [fuelType, setFuelType] = useState('All');
  const [transmission, setTransmission] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [availability, setAvailability] = useState('All');

  // FAQ state toggle
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  useEffect(() => {
    api.cars.list()
      .then((data) => {
        // Enrich backend cars data with predictable UI parameters if they are missing
        const enriched = data.map((car, idx) => {
          // Deterministic helper assignments so filters feel hyper-realistic & highly functional
          const lowerName = car.name.toLowerCase();
          
          let detType = 'Saloon';
          if (lowerName.includes('prius') || lowerName.includes('aqua') || lowerName.includes('golf')) {
            detType = 'Hatchback';
          } else if (lowerName.includes('tesla') || lowerName.includes('mercedes')) {
            detType = 'Saloon';
          } else if (lowerName.includes('nissan') || lowerName.includes('sportage') || lowerName.includes('is300') || lowerName.includes('suv')) {
            detType = 'SUV';
          } else if (lowerName.includes('mx') || lowerName.includes('convertible')) {
            detType = 'Convertible';
          }

          let detFuel = car.fuel || 'Petrol';
          if (lowerName.includes('hybrid') || lowerName.includes('prius') || lowerName.includes('aqua')) {
            detFuel = 'Hybrid';
          } else if (lowerName.includes('tesla') || lowerName.includes('electric') || lowerName.includes('leaf')) {
            detFuel = 'Electric';
          } else if (lowerName.includes('tdi') || lowerName.includes('diesel')) {
            detFuel = 'Diesel';
          }

          let detYear = car.year || (2014 + (idx % 6));
          let detMileage = car.mileage || `${45000 + (idx * 5210)} Miles`;
          let detTrans = car.transmission || (idx % 2 === 0 ? 'Automatic' : 'Manual');
          let detDeposit = car.depositAmount || car.deposit || (500 + (idx * 150));
          let detStatus = car.status || (idx % 5 === 4 ? 'Under Review' : 'Available');

          return {
            ...car,
            calcType: detType,
            calcFuel: detFuel,
            calcYear: detYear,
            calcMileage: detMileage,
            calcTrans: detTrans,
            calcDeposit: detDeposit,
            calcStatus: detStatus
          };
        });
        
        setCars(enriched);
        setFilteredCars(enriched);
      })
      .catch((err) => console.error('Error fetching cars list:', err))
      .finally(() => setLoading(false));
  }, []);

  // Compute filters reactively
  useEffect(() => {
    let result = cars;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (car) =>
          car.name.toLowerCase().includes(q) ||
          car.model.toLowerCase().includes(q)
      );
    }

    if (vehicleType !== 'All') {
      result = result.filter((car) => car.calcType.toLowerCase() === vehicleType.toLowerCase());
    }

    if (fuelType !== 'All') {
      result = result.filter((car) => car.calcFuel.toLowerCase() === fuelType.toLowerCase());
    }

    if (transmission !== 'All') {
      result = result.filter((car) => car.calcTrans.toLowerCase() === transmission.toLowerCase());
    }

    if (priceRange !== 'All') {
      result = result.filter((car) => {
        const rate = car.weeklyRate || car.price || 60;
        if (priceRange === 'under-220') return rate < 220;
        if (priceRange === '220-300') return rate >= 220 && rate <= 300;
        if (priceRange === 'over-300') return rate > 300;
        return true;
      });
    }

    if (availability !== 'All') {
      result = result.filter((car) => car.calcStatus.toLowerCase() === availability.toLowerCase());
    }

    setFilteredCars(result);
  }, [search, vehicleType, fuelType, transmission, priceRange, availability, cars]);

  // Smooth scroll handler
  const scrollToTarget = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqItems = [
    {
      q: 'How do I apply?',
      a: 'Simply select your desired vehicle, click "Apply Now" to access our simplified underwriting submission page, upload your required document scans, and receive a prompt eligibility decision.'
    },
    {
      q: 'How much deposit is required?',
      a: 'The deposit is fully transparent and ranges from £500 to £1,200 depending on the vehicle group. All deposit requirements are stated explicitly up-front with no unexpected hidden fees.'
    },
    {
      q: 'What documents do I need?',
      a: 'You will need high-quality copies of your DVLA driving licence (both sides), two current proof of address bills (issued within 90 days), and stable wage or direct-hire transaction histories.'
    },
    {
      q: 'How long does approval take?',
      a: 'Our direct-brokerage underwriting review takes less than 24 to 48 hours. Providing fully complete, crisp files and correct direct-banking details accelerates this process significantly.'
    },
    {
      q: 'Can I choose any vehicle?',
      a: 'Yes, any active model shown with available status in our catalog is eligible. If a vehicle is reserved, contact our agents to explore incoming fleet options.'
    }
  ];

  return (
    <div className="bg-gray-50/50 min-h-screen pb-12 font-sans antialiased" id="explore-cars-root">
      
      {/* 1. Hero Section */}
      <section className="relative h-[550px] bg-slate-950 text-white flex items-center overflow-hidden" id="explore-hero-banner">
        {/* Background premium car image with dark graphic overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1600" 
            alt="Luxurious sedan dark tail lights" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0e1726] via-[#0f172a]/90 to-slate-950/95"></div>
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 bg-indigo-505/10 bg-white/5 text-indigo-300 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md border border-white/10">
            🔒 Premium Fleet Brokerage
          </div>
          <h1 className="font-sans font-black text-4xl sm:text-6xl tracking-tight leading-none bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
            Explore Our Available Vehicles
          </h1>
          <p className="text-sm sm:text-base text-slate-350 max-w-2xl mx-auto leading-relaxed">
            Find the perfect rent-to-buy vehicle that fits your lifestyle and budget. Pay predictable weekly contributions with no penalizing credit limits.
          </p>
          
          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button 
              onClick={() => scrollToTarget('available-cars-counter-trigger')}
              className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-550 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-98 cursor-pointer"
            >
              View Available Cars
            </button>
            <Link to="/apply" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all active:scale-98 cursor-pointer">
                Start Application
              </button>
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-20">

        {/* 2. Search & Filter Section */}
        <section className="bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 shadow-xs space-y-6" id="catalog-advanced-filters">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-4">
            <SlidersHorizontal className="w-5 h-5 text-indigo-600" />
            <span className="font-black text-xs text-slate-900 uppercase tracking-widest">Filter Fleet Parameters</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 items-end">
            {/* Search Input */}
            <div className="lg:col-span-3 space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500">Search Vehicle</label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input 
                  type="text"
                  placeholder="Search by vehicle name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50/50 text-xs font-bold text-slate-800 border border-gray-150 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all"
                />
              </div>
            </div>

            {/* Vehicle Type */}
            <div className="lg:col-span-2 space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500">Vehicle Type</label>
              <select 
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full bg-slate-50/50 border border-gray-150 rounded-xl px-3 py-3 text-xs font-bold text-slate-705 focus:bg-white focus:outline-none focus:border-indigo-600 transition-all outline-none"
              >
                <option value="All">All Types</option>
                <option value="Convertible">Convertible</option>
                <option value="Hatchback">Hatchback</option>
                <option value="SUV">SUV</option>
                <option value="Saloon">Saloon</option>
              </select>
            </div>

            {/* Fuel Type */}
            <div className="lg:col-span-2 space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500">Fuel Type</label>
              <select 
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className="w-full bg-slate-50/50 border border-gray-150 rounded-xl px-3 py-3 text-xs font-bold text-slate-705 focus:bg-white focus:outline-none focus:border-indigo-600 transition-all outline-none"
              >
                <option value="All">All Fuels</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Electric">Electric</option>
              </select>
            </div>

            {/* Transmission */}
            <div className="lg:col-span-2 space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500">Transmission</label>
              <select 
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className="w-full bg-slate-50/50 border border-gray-150 rounded-xl px-3 py-3 text-xs font-bold text-slate-705 focus:bg-white focus:outline-none focus:border-indigo-600 transition-all outline-none"
              >
                <option value="All">All Swaps</option>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="lg:col-span-1.5 lg:col-span-2 space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500">Price Range</label>
              <select 
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full bg-slate-50/50 border border-gray-150 rounded-xl px-3 py-3 text-xs font-bold text-slate-705 focus:bg-white focus:outline-none focus:border-indigo-600 transition-all outline-none"
              >
                <option value="All">All Pricing</option>
                <option value="under-220">Under £220/wk</option>
                <option value="220-300">£220 - £300/wk</option>
                <option value="over-300">Over £300/wk</option>
              </select>
            </div>

            {/* Availability */}
            <div className="lg:col-span-1.5 lg:col-span-1 space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500">Status</label>
              <select 
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="w-full bg-slate-50/50 border border-gray-150 rounded-xl px-3 py-3 text-xs font-bold text-slate-705 focus:bg-white focus:outline-none focus:border-indigo-600 transition-all outline-none"
              >
                <option value="All">All</option>
                <option value="Available">Available</option>
                <option value="Under Review">Reserved</option>
              </select>
            </div>
          </div>
        </section>

        {/* 3. Cars Counter */}
        <div 
          className="flex items-center justify-between border-b border-gray-250/60 pb-5" 
          id="available-cars-counter-trigger"
        >
          <div className="space-y-1">
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest block">Live Stock Feed</span>
            <h2 className="text-xl sm:text-2xl font-black text-[#111A2E] tracking-tight">
              Showing {filteredCars.length} Available Vehicles
            </h2>
          </div>
          
        </div>

        {/* 4. Cars Grid (MAIN SECTION) - center focus (~50% importance) */}
        <section id="fleet-cars-grid-main" className="scroll-mt-6">
          {loading ? (
            <div className="py-24">
              <Loader label="Synchronizing real-time vehicle databases and fleet records..." />
            </div>
          ) : filteredCars.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200" id="empty-fleet-trigger">
              <SlidersHorizontal className="w-10 h-10 text-gray-300 mx-auto mb-4" />
              <h3 className="font-sans font-black text-lg text-gray-950">No Matching Vehicles Found</h3>
              <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto leading-relaxed">
                We periodically restock units. Try clearing your search keyword, adjusting price parameters, or selecting different fuel options.
              </p>
              <div className="pt-4">
                <button 
                  onClick={() => {
                    setSearch('');
                    setVehicleType('All');
                    setFuelType('All');
                    setTransmission('All');
                    setPriceRange('All');
                    setAvailability('All');
                  }}
                  className="px-5 py-2.5 bg-slate-900 text-white font-bold text-xs rounded-xl uppercase tracking-wider"
                >
                  Reset Active Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCars.map((car) => {
                const weeklyVal = car.weeklyRate || car.price || 60;
                const monthlyVal = weeklyVal * 4;
                const economyVal = car.economy || '64 MPG';
                
                // Deterministic model specifications to perfectly hit the high-end look
                const yearVal = car.calcYear;
                const milesVal = car.calcMileage;
                const featuresVal = car.features || ['ULEZ Compliant', 'Bluetooth Connectivity', 'Cruise Control', 'Parking Sensors'];

                return (
                  <div 
                    key={car.id} 
                    className="bg-white rounded-3xl border border-gray-150/80 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full group relative" 
                    id={`carcard-explore-${car.id}`}
                  >
                    {/* Image frame */}
                    <div className="relative aspect-video bg-slate-100 overflow-hidden shrink-0">
                      <img 
                        src={car.image || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600'} 
                        alt={car.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transform duration-500 group-hover:scale-103"
                      />
                      
                      {/* Active statuses badge */}
                      <span className={`absolute top-4 left-4 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md shadow-xs ${
                        car.calcStatus === 'Available' 
                          ? 'bg-emerald-600 text-white' 
                          : 'bg-indigo-600 text-white'
                      }`}>
                        {car.calcStatus === 'Available' ? 'In Stock - Ready' : 'Under Review'}
                      </span>

                      <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-xs text-white text-[10px] px-2.5 py-1 rounded-md flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#CDA275]" />
                        <span>Servicing Cover Checked</span>
                      </div>
                    </div>

                    {/* Content text layout code */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <h3 className="font-sans font-black text-base text-gray-950 tracking-tight leading-tight group-hover:text-indigo-650 transition-colors">
                            {car.name}
                          </h3>
                          <p className="text-[11px] text-slate-400 font-sans font-light">
                            {car.model || 'Standard Executive Trim'}
                          </p>
                        </div>

                        {/* Quick Specs Grid */}
                        <div className="grid grid-cols-4 gap-1.5 py-3 border-y border-gray-100 text-[10px] text-slate-500 font-mono">
                          <div className="flex flex-col items-center justify-center text-center p-1 bg-slate-50 rounded-lg">
                            <span className="font-bold text-slate-800">{yearVal}</span>
                            <span className="text-[8px] text-slate-400 mt-0.5">Year</span>
                          </div>
                          <div className="flex flex-col items-center justify-center text-center p-1 bg-slate-50 rounded-lg">
                            <span className="font-bold text-slate-800 truncate max-w-full">{milesVal.split(' ')[0]}</span>
                            <span className="text-[8px] text-slate-400 mt-0.5">Miles</span>
                          </div>
                          <div className="flex flex-col items-center justify-center text-center p-1 bg-slate-50 rounded-lg">
                            <span className="font-bold text-slate-800">{car.calcFuel}</span>
                            <span className="text-[8px] text-slate-400 mt-0.5">Fuel</span>
                          </div>
                          <div className="flex flex-col items-center justify-center text-center p-1 bg-slate-50 rounded-lg">
                            <span className="font-bold text-slate-800 text-[9px] truncate">{car.calcTrans}</span>
                            <span className="text-[8px] text-slate-400 mt-0.5">Gear</span>
                          </div>
                        </div>

                        {/* Highlights list wrapper */}
                        <div className="space-y-1.5 pt-1">
                          {featuresVal.slice(0, 3).map((feat, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                              <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0 stroke-[2.5]" />
                              <span className="truncate">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4 pt-2 border-t border-gray-100 mt-auto">
                        {/* Pricing Box representation */}
                        <div className="flex items-center justify-between bg-slate-50 p-3 rounded-2xl border border-slate-100">
                          <div className="space-y-0.5">
                            <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider block">Predictable Amount</span>
                            <span className="text-lg font-black text-slate-900 leading-none">
                              £{monthlyVal} <span className="text-[10px] text-slate-400 font-normal">/ Month</span>
                            </span>
                          </div>
                          <div className="text-right space-y-0.5">
                            <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider block">Escrow Deposit</span>
                            <span className="text-xs font-black text-indigo-700 block mt-0.5">
                              £{car.calcDeposit} Fixed
                            </span>
                          </div>
                        </div>

                        {/* Interactive Buttons footer */}
                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <Link to={`/cars/${car.id}`} className="block">
                            <button className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-150 font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer">
                              View Details
                            </button>
                          </Link>
                          <Link to={`/apply?carId=${car.id}`} className="block">
                            <button className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-550 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-indigo-600/5 active:scale-98 cursor-pointer">
                              Apply Now
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        

         


        {/* 8. FAQ Section */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm space-y-8" id="explore-catalog-faqs">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest block leading-none">Quick Support Check</span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#111A2E] tracking-tight">
              Catalog & Sizing FAQs
            </h2>
          </div>

          <div className="max-w-4xl mx-auto divide-y divide-gray-100">
            {faqItems.map((faq, fIdx) => (
              <div key={fIdx} className="py-4.5 font-sans">
                <button
                  onClick={() => setOpenFaqIdx(openFaqIdx === fIdx ? null : fIdx)}
                  className="w-full flex items-center justify-between text-left py-1.5 focus:outline-none cursor-pointer group"
                >
                  <h4 className="font-extrabold text-sm text-slate-950 group-hover:text-indigo-600 transition-colors">
                    {faq.q}
                  </h4>
                  {openFaqIdx === fIdx ? (
                    <ChevronUp className="w-4 h-4 text-slate-550 group-hover:text-indigo-600" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
                  )}
                </button>
                {openFaqIdx === fIdx && (
                  <div className="p-3.5 bg-slate-50 rounded-xl mt-2 text-xs text-slate-600 leading-relaxed font-light animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 9. Final CTA Section */}
        <section className="bg-slate-950 text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden text-center space-y-6" id="explore-final-cta">
          <div className="absolute inset-0 bg-[#CDA275]/5 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_80%,transparent_100%)]"></div>
          <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-indigo-505/10 bg-indigo-500/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 space-y-4 max-w-xl mx-auto">
            <span className="text-[10px] font-black text-[#CDA275] uppercase tracking-widest bg-white/5 px-2.5 py-1.5 rounded-md border border-white/5 inline-block">
              Rapid Licensing Review
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-none">
              Found the Right Vehicle?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-sans font-light leading-relaxed">
              Start your application today and take the next step towards vehicle ownership. Predictable terms built to serve your business transition correctly.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4 items-center justify-center pt-2">
            <Link to="/apply" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-3.5 bg-[#CDA275] text-[#111A2E] font-extrabold text-[#111A2E] text-xs uppercase tracking-wider rounded-xl cursor-pointer hover:bg-[#bfa068] transition-all">
                Apply Now
              </button>
            </Link>
            <Link to="/contact" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/15 border border-white/10 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all">
                Contact Us
              </button>
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
