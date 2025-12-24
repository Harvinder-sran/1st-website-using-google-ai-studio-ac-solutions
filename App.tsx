
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AIChatBot from './components/AIChatBot';

function App() {
  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900 bg-white dark:bg-slate-950 transition-colors duration-300">
      <Header />
      <main>
        <Hero />
        
        {/* Trust Bar */}
        <div className="bg-white dark:bg-slate-950 py-12 border-y border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="container mx-auto px-6">
            <p className="text-center text-slate-400 dark:text-slate-500 text-sm font-semibold uppercase tracking-widest mb-8">Trusted Manufacturers We Service</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 dark:hover:grayscale-0 transition-all">
              {['Carrier', 'Trane', 'Lennox', 'Rheems', 'Goodman'].map(brand => (
                <span key={brand} className="text-2xl md:text-3xl font-black text-slate-400 dark:text-slate-600">{brand}</span>
              ))}
            </div>
          </div>
        </div>

        <Services />

        <Testimonials />
        
        {/* Features Highlights */}
        <section className="py-24 bg-blue-600 dark:bg-blue-700 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-24"></div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div>
                <div className="text-4xl font-black mb-2 text-white">15+</div>
                <div className="text-blue-100 font-medium">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-2 text-white">10k+</div>
                <div className="text-blue-100 font-medium">Completed Projects</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-2 text-white">100%</div>
                <div className="text-blue-100 font-medium">Satisfaction Guaranteed</div>
              </div>
            </div>
          </div>
        </section>

        <ContactForm />
      </main>
      <Footer />
      
      {/* AI Assistant */}
      <AIChatBot />
    </div>
  );
}

export default App;
