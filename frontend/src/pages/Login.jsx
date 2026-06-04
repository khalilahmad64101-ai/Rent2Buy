import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Mail, Lock, Car, Sparkles } from 'lucide-react';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      await login({ email, password });
      navigate(redirectUrl);
    } catch (err) {
      setErrorMsg(err.message || 'Credentials authentication failed. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  // Demo driver fast login profiles
  const handleFastLogin = async (selectedEmail, selectedPassword) => {
    setEmail(selectedEmail);
    setPassword(selectedPassword);
    setErrorMsg('');
    setLoading(true);
    try {
      await login({ email: selectedEmail, password: selectedPassword });
      navigate(redirectUrl);
    } catch (err) {
      setErrorMsg(err.message || 'Pre-load profiles validation failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-gray-50" id="login-form-view">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-gray-150 shadow-sm relative">
        <div className="absolute top-4 right-4 text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded text-[10px] font-semibold flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Session Encrypted</span>
        </div>

        {/* Branding header */}
        <div className="text-center space-y-1">
          <div className="flex justify-center text-indigo-600 mb-2">
            <Car className="h-10 w-10 stroke-[2.5]" />
          </div>
          <h2 className="font-sans font-bold text-2xl text-gray-950 tracking-tight">Well Come Back</h2>
          <p className="text-xs text-gray-500 font-sans">
            Access your secure Rent2Buy driver workspace.
          </p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 text-red-700 text-xs p-3.5 rounded-xl border border-red-100 font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 font-semibold mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="driver@example.com"
                className="w-full text-xs pl-10 pr-3 py-2.5 border border-gray-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-505"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 font-semibold mb-1">Pass Word</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full text-xs pl-10 pr-3 py-2.5 border border-gray-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-505"
              />
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              className="w-full font-bold py-2.5 shadow"
            >
              {loading ? 'Authenticating with core db...' : 'Sign In to Driver Workspace'}
            </Button>
          </div>
        </form>

        {/* Fast login helpers */}
        <div className="border-t border-gray-100 pt-5 space-y-2">
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block text-center">DEMO FAST PORTAL SESSIONS</span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleFastLogin('user@example.com', 'password123')}
              className="p-2 border border-indigo-100 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-left font-sans text-[11px]"
            >
              <strong className="block text-indigo-900 font-semibold">Lease Driver</strong>
              user@example.com
            </button>
            <button
              onClick={() => handleFastLogin('admin@example.com', 'admin123')}
              className="p-2 border border-amber-100 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-left font-sans text-[11px]"
            >
              <strong className="block text-amber-900 font-semibold">Fleet Underwriter</strong>
              admin@example.com
            </button>
          </div>
        </div>

        {/* Redirect sign up */}
        <div className="text-center text-xs text-gray-500 pt-2 pb-1">
          New to are fleet?{' '}
          <Link to="/signup" className="text-indigo-600 font-semibold hover:underline">
            Register your driver licence here
          </Link>
        </div>
      </div>
    </div>
  );
}
