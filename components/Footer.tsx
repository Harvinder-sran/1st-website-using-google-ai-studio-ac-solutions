
import React, { useState } from 'react';

const SUPABASE_URL = 'https://iaduamvepsbjmtfdthwm.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlhZHVhbXZlcHNiam10ZmR0aHdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1Njc5NjgsImV4cCI6MjA4MjE0Mzk2OH0.JUwA5EhH3zx6DYivgXIhPsylOX4ue_HJb229GWT7Nbg';

const Footer: React.FC = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const supabase = (window as any).supabase?.createClient(SUPABASE_URL, SUPABASE_KEY);
      if (!supabase) throw new Error("Supabase not found");

      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      // Success - redirect to admin page
      window.location.href = './admin.html';
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.message || "Wrong email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
              <span className="font-bold text-xl text-white">ArcticEdge</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Trusted by thousands of residents. Providing high-quality AC repair, installation, and maintenance since 2010.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'instagram'].map((platform) => (
                <a key={platform} href="#" className="w-10 h-10 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg flex items-center justify-center transition-all">
                  <span className="sr-only">{platform}</span>
                  <div className="w-5 h-5 bg-current opacity-20 rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Our Services</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Get a Quote</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Our Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Emergency Repair</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Central AC Setup</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Ductless Mini-Splits</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Smart Thermostats</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Business Hours</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex justify-between">
                <span>Mon - Fri:</span>
                <span className="text-slate-100">8:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday:</span>
                <span className="text-slate-100">9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-slate-100">Emergency Only</span>
              </li>
              <li className="pt-4 text-blue-400 font-semibold italic text-xs">
                * 24/7 Emergency Hotline Available for Premium Members
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} ArcticEdge Solutions. All rights reserved.</p>
          <button 
            onClick={() => setShowLogin(true)}
            className="mt-4 md:mt-0 opacity-40 hover:opacity-100 transition-opacity text-xs"
          >
            Admin Access
          </button>
        </div>
      </div>

      {/* Admin Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setShowLogin(false)}
          ></div>
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
              <h4 className="font-bold text-lg">Admin Authentication</h4>
              <button 
                onClick={() => setShowLogin(false)}
                className="hover:bg-blue-700 p-1 rounded-full transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            
            <form onSubmit={handleAdminLogin} className="p-8 space-y-6">
              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm border border-red-100 dark:border-red-800">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="admin@arcticedge.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-100 dark:shadow-none flex items-center justify-center"
              >
                {isLoading ? (
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : 'Log In to Dashboard'}
              </button>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
