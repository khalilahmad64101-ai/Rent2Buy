import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Button } from '../ui/Button';
import { Car, User, LogOut, Menu, X, Shield, Layers, HelpCircle, Mail, HelpCircle as FaqIcon, MessageCircle, CreditCard, ChevronDown } from 'lucide-react';

export function Navbar() {
  const { user, logout, syncDriverData } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  // Payment Modal States
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [payAmount, setPayAmount] = useState('100');
  const [payMethod, setPayMethod] = useState('Debit Card');
  const [payCarName, setPayCarName] = useState('Toyota Prius Hybrid');
  const [payLoading, setPayLoading] = useState(false);
  const [payMessage, setPayMessage] = useState(null);
  const [cardNumber, setCardNumber] = useState('4532 7182 9011 4832');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('341');

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    navigate('/login');
    setMobileMenuOpen(false);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setPayLoading(true);
    setPayMessage(null);

    try {
      const payload = {
        carName: payCarName,
        amount: Number(payAmount),
        email: user ? user.email : 'guest@rent2go.com',
        method: payMethod,
      };

      // Call the simulated API payments endpoint
      await api.payments.create(payload);
      
      setPayMessage({
        type: 'success',
        text: `Success! Your rent contribution of £${payAmount} has been logged safely. Thank you!`
      });

      if (user) {
        await syncDriverData();
      }

      // Automatically close modal after success
      setTimeout(() => {
        setPaymentModalOpen(false);
        setPayMessage(null);
      }, 3000);

    } catch (err) {
      setPayMessage({
        type: 'error',
        text: err.message || 'Payment processing failed. Please check details and try again.'
      });
    } finally {
      setPayLoading(false);
    }
  };

  const navLinks = [
    { label: 'HOME', path: '/' },
    { label: 'EXPLORE CARS', path: '/cars' },
    { label: 'TRACK RIDE', path: '/track-ride' },
    { label: 'HOW IT WORKS', path: '/how-it-works' },
    { label: 'CONTACT', path: '/contact' },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm" id="exact-navbar-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Brand matching image 100% same to same */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center group focus:outline-none" id="branding-link">
              {/* Dark circle with gold/beige car icon inside */}
              <div className="w-10 h-10 rounded-full bg-[#111A2E] flex items-center justify-center mr-2 shadow-sm transition-transform group-hover:scale-105">
                <Car className="h-5 w-5 text-[#CDA275]" strokeWidth={2.5} />
              </div>
              
              {/* Text elements: RENT (black/dark-blue), 2GO (bold accent blue), BUYCARZ badge */}
              <div className="flex items-center">
                <span className="font-extrabold text-[22px] tracking-tight text-[#111A2E]">
                  RENT
                </span>
                <span className="font-extrabold text-[22px] tracking-tight text-[#2563EB] ml-0.5">
                  2GO
                </span>
                
                {/* Gold BUYCARZ rounded badge with dark navy text */}
                <span className="ml-2 px-2.5 py-1 text-[10px] font-black bg-[#CDA275] text-[#111A2E] tracking-widest rounded-md uppercase align-middle whitespace-nowrap shadow-xs">
                  BUYCARZ
                </span>
              </div>
            </Link>
          </div>

          {/* Center Navigation Links matching image 100% same to same */}
          <div className="hidden lg:flex items-center justify-center space-x-8 h-full">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`h-full inline-flex items-center px-0.5 border-b-[3px] font-sans font-extrabold text-[13px] tracking-wide transition-all ${
                  isActive(link.path)
                    ? 'border-[#2563EB] text-[#2563EB]'
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-200'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Action Buttons matching image 100% same to same */}
          <div className="hidden lg:flex items-center space-x-3.5">
            {/* Outline Button: MAKE A PAYMENT */}
            <button
              onClick={() => {
                setPayMessage(null);
                setPaymentModalOpen(true);
              }}
              className="flex items-center gap-2 px-4.5 py-2 px-5 bg-white border border-[#CDA275] hover:bg-[#FAF8F5] text-[#111A2E] font-extrabold text-xs uppercase tracking-wider rounded-md transition-all duration-200 cursor-pointer shadow-xs whitespace-nowrap"
            >
              <span>PAYMENTS</span>
            </button>

            {/* Filled Button: TAXI • PORTAL */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#111A2E] hover:bg-[#1D2B4A] text-white font-extrabold text-xs uppercase tracking-wider rounded-md transition-all duration-200 cursor-pointer shadow-sm whitespace-nowrap"
                >
                  <span>👤</span>
                  <span>PROFILE</span>
                  <ChevronDown className={`w-3 h-3 ml-0.5 transition-transform ${userDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* User Dropdown Profile option details */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-1.5 z-10 animate-fade-in">
                    <div className="px-4 py-2 border-b border-gray-50">
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Driver Account</p>
                      <p className="font-bold text-sm text-[#111A2E] truncate mt-0.5">{user.fullName || user.email}</p>
                      <p className="text-[10px] text-[#2563EB] font-bold mt-0.5">{user.role?.toUpperCase()} ACCESS</p>
                    </div>
                    
                    <Link
                      to="/dashboard"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center px-4 py-2 text-sm text-[#111A2E] font-bold hover:bg-slate-50 transition-colors"
                    >
                      <Layers className="w-4 h-4 mr-2 text-slate-400" />
                      My Portal Dashboard
                    </Link>

                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center px-4 py-2 text-sm text-amber-600 font-bold hover:bg-amber-50/50 transition-colors"
                      >
                        <Shield className="w-4 h-4 mr-2" />
                        Admin Panel
                      </Link>
                    )}

                    

                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 font-bold hover:bg-red-50/50 text-left transition-colors border-t border-gray-50 mt-1.5"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login">
                <button
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#111A2E] hover:bg-[#1D2B4A] text-white font-extrabold text-xs uppercase tracking-wider rounded-md transition-all duration-200 cursor-pointer shadow-sm whitespace-nowrap"
                >
                  <span>👤</span>
                  <span>PROFILE</span>
                </button>
              </Link>
            )}
          </div>

          {/* Mobile hamburger menu / toggler icon */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#111A2E] hover:text-[#2563EB] focus:outline-none p-2 rounded-md hover:bg-slate-50 transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-xl animate-fade-in absolute w-full left-0 z-40">
          <div className="px-4 py-5 space-y-3.5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-extrabold tracking-wide transition-all ${
                  isActive(link.path)
                    ? 'bg-blue-50 text-[#2563EB]'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="border-t border-gray-100 pt-5 mt-4 flex flex-col sm:flex-row gap-3">
              {/* Payment trigger on Mobile */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPaymentModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white border border-[#CDA275] text-[#111A2E] font-extrabold text-xs uppercase tracking-wider rounded-md transition-all shadow-xs"
              >
                <span>PAYMENT</span>
              </button>

              {/* Taxi portal trigger on Mobile */}
              {user ? (
                <div className="w-full flex flex-col gap-2">
                  <div className="px-3 py-1.5 text-xs text-slate-500 font-semibold bg-gray-50 rounded-md">
                    Logged in as: <span className="text-[#111A2E] font-bold">{user.fullName || user.email}</span>
                  </div>
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="w-full">
                    <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#111A2E] text-white font-extrabold text-xs uppercase tracking-wider rounded-md transition-all">
                      <span>👤</span>
                      <span>MY PORTAL DASHBOARD</span>
                    </button>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 text-red-600 font-extrabold text-xs uppercase tracking-wider rounded-md"
                  >
                    <LogOut className="w-4 h-4" />
                    SIGN OUT
                  </button>
                </div>
              ) : (
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full">
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#111A2E] text-white font-extrabold text-xs uppercase tracking-wider rounded-md shadow-sm">
                    <span>👤</span>
                    <span>PROFILE</span>
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Embedded High-Fidelity Custom Payment Modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 bg-[#111A2ED9] backdrop-blur-xs flex items-center justify-center z-[100] p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-gray-100 overflow-hidden transform transition-all animate-scale-up">
            
            {/* Modal Header */}
            <div className="px-6 py-5 bg-[#111A2E] text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-xl">💳</span>
                <div>
                  <h3 className="font-extrabold text-base tracking-wider text-white uppercase">Settle Contribution</h3>
                  <p className="text-[10px] text-[#CDA275] font-bold tracking-widest uppercase mt-0.5">Rent2Go BuyCarz Payment System</p>
                </div>
              </div>
              <button
                onClick={() => setPaymentModalOpen(false)}
                className="p-1 px-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handlePaymentSubmit} className="p-6 space-y-4">
              
              {payMessage && (
                <div className={`p-4 rounded-xl flex items-start gap-2.5 text-sm font-bold ${
                  payMessage.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
                }`}>
                  <span className="text-base">{payMessage.type === 'success' ? '✅' : '❌'}</span>
                  <div className="flex-1">{payMessage.text}</div>
                </div>
              )}

              {/* Vehicle Selection */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">Selected Asset / Lease Vehicle</label>
                <select
                  value={payCarName}
                  onChange={(e) => setPayCarName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-bold bg-white text-slate-900 focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                  required
                >
                  <option value="Toyota Prius Hybrid">Toyota Prius Hybrid (Uber-Ready)</option>
                  <option value="Hyundai Ioniq Hybrid">Hyundai Ioniq Hybrid (Premium)</option>
                  <option value="Nissan Leaf EV">Nissan Leaf EV (All Electric)</option>
                  <option value="Tesla Model 3">Tesla Model 3 Long Range</option>
                  <option value="Skoda Octavia Hatch">Skoda Octavia Hatch (Elite)</option>
                </select>
              </div>

              {/* Amount Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">Contribution Amount (£)</label>
                  <input
                    type="number"
                    min="10"
                    max="5000"
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-[#2563EB]/20"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">Payment Channel</label>
                  <select
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-bold bg-white text-slate-900 focus:ring-2 focus:ring-[#2563EB]/20"
                    required
                  >
                    <option value="Debit Card">Debit Card</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Stripe Link">Stripe Gate</option>
                    <option value="Bank Transfer">Direct Bank Wire</option>
                  </select>
                </div>
              </div>

              {/* Card Form Mock representation */}
              <div className="border border-slate-100 bg-slate-50/70 p-4.5 rounded-2xl relative overflow-hidden">
                <div className="absolute right-4 top-4 text-xs font-extrabold uppercase tracking-widest text-slate-300">SECURE SHIELD</div>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Card Number (Simulated)</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-white px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-mono font-bold text-slate-800"
                      placeholder="XXXX XXXX XXXX XXXX"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Expiration</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-mono font-bold text-slate-800"
                        placeholder="MM/YY"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Security Code</label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-white px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-mono font-bold text-slate-800"
                        placeholder="CVV"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPaymentModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-slate-50 text-slate-600 text-xs font-extrabold uppercase tracking-wide cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={payLoading}
                  className="px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#2563EB]/50 text-white text-xs font-extrabold uppercase tracking-wide cursor-pointer transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  {payLoading ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Payment (£{payAmount})</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </nav>
  );
}
