
import React, { useState } from 'react';
import { ContactFormData } from '../types';

// Supabase Configuration
const SUPABASE_URL = 'https://iaduamvepsbjmtfdthwm.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlhZHVhbXZlcHNiam10ZmR0aHdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1Njc5NjgsImV4cCI6MjA4MjE0Mzk2OH0.JUwA5EhH3zx6DYivgXIhPsylOX4ue_HJb229GWT7Nbg';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    serviceType: 'repair',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      // Check if Supabase is available on the window object
      if (!(window as any).supabase) {
        throw new Error('Database connection library not found. Please refresh the page or check your connection.');
      }

      // Initialize Supabase client
      const supabase = (window as any).supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

      // Perform insertion into 'requests' table
      const { error: supabaseError } = await supabase
        .from('requests')
        .insert([
          {
            customer_name: formData.name,
            customer_phone: formData.phone,
            service_type: formData.serviceType,
            brief_message: formData.message || null,
            status: 'new' // Default status for new requests
          }
        ]);

      if (supabaseError) {
        // Log detailed error for debugging using JSON.stringify to see object content
        console.error('Supabase Insertion Error:', JSON.stringify(supabaseError, null, 2));
        throw supabaseError;
      }

      setIsSuccess(true);
      setFormData({ name: '', phone: '', serviceType: 'repair', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err: any) {
      // Fix: Serialize the error object so it doesn't print [object Object]
      console.error('Submission Catch Block Error:', JSON.stringify(err, null, 2));
      
      // Extract meaningful error message
      let displayMessage = 'An unexpected error occurred while submitting your request.';
      
      if (err) {
        // Handle RLS (Row-Level Security) specific error
        if (err.code === '42501') {
           displayMessage = 'Server Configuration Error: The database is rejecting the request due to security policies. Please ensure the "requests" table has an active RLS policy allowing public INSERTs.';
        } else if (typeof err === 'string') {
          displayMessage = err;
        } else if (err.message) {
          displayMessage = err.message;
        } else if (err.error_description) {
          displayMessage = err.error_description;
        } else {
          // Fallback to stringifying the object if no message property exists
          try {
            displayMessage = `Error: ${JSON.stringify(err)}`;
          } catch (e) {
            displayMessage = 'Unknown error occurred.';
          }
        }
      }
      
      setErrorMessage(displayMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="flex-1">
            <h2 className="text-blue-600 dark:text-blue-400 font-bold tracking-wider uppercase text-sm mb-3">Get in Touch</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-8 leading-tight">Ready to Restore Your Comfort?</h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Call Us Anytime</h4>
                  <p className="text-slate-600 dark:text-slate-400">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Service Area</h4>
                  <p className="text-slate-600 dark:text-slate-400">Greater Metro Area & Surrounding Suburbs</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800">
              <p className="italic text-slate-600 dark:text-slate-300 mb-4">"ArcticEdge saved us during a heatwave! They arrived within the hour and had our AC back up in no time. Highly recommend!"</p>
              <div className="flex items-center space-x-3">
                <img src="https://picsum.photos/50/50?random=10" className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700" alt="Avatar" />
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">Sarah Jenkins</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Homeowner, Downtown</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-xl">
            <div className="bg-white dark:bg-slate-900 p-8 lg:p-10 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">Schedule Your Service</h4>
              
              {isSuccess ? (
                <div className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-6 rounded-2xl text-center">
                  <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <h5 className="font-bold text-xl mb-2">Request Received!</h5>
                  <p>Our team will call you within 15 minutes to confirm your appointment.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMessage && (
                    <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 p-4 rounded-xl text-sm border border-red-100 dark:border-red-800">
                      <strong>Submission Error:</strong> {errorMessage}
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-600 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 transition-all outline-none"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="(555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-600 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 transition-all outline-none"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Service Type</label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-600 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 transition-all outline-none"
                      value={formData.serviceType}
                      onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
                    >
                      <option value="repair">Repair</option>
                      <option value="installation">New Installation</option>
                      <option value="maintenance">Maintenance Tune-up</option>
                      <option value="emergency">Emergency (High Priority)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Brief Message (Optional)</label>
                    <textarea 
                      rows={3}
                      placeholder="Tell us a bit about the issue..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-600 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 transition-all outline-none"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-100 dark:shadow-none transition-all flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Sending...</span>
                      </span>
                    ) : (
                      <span>Book Free Inspection</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
