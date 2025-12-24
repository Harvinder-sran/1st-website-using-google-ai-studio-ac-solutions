
import React from 'react';

const testimonials = [
  {
    name: "John D.",
    location: "Park Slope",
    quote: "ArcticEdge was a lifesaver when our AC died during the hottest week of July. They were on-site in 45 minutes and had the unit repaired within an hour. Truly professional!",
    stars: 5
  },
  {
    name: "Sarah K.",
    location: "Greenwich Village",
    quote: "I've used several HVAC companies over the years, but none were as thorough as the team at ArcticEdge. Their routine maintenance plan is actually worth every penny.",
    stars: 5
  },
  {
    name: "Michael R.",
    location: "Chelsea",
    quote: "Transparent pricing and expert advice. They helped us choose a new energy-efficient system that has already lowered our electricity bills by 20%. Highly recommended!",
    stars: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 dark:text-blue-400 font-bold tracking-wider uppercase text-sm mb-3">Testimonials</h2>
          <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-6">What Our Customers Say</h3>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Don't just take our word for it. Join thousands of satisfied homeowners who trust ArcticEdge for their comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Decorative background element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1/2 bg-blue-100/30 dark:bg-blue-900/10 blur-3xl rounded-full -z-10"></div>
          
          {testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 flex flex-col justify-between transform transition-all hover:-translate-y-2"
            >
              <div>
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-600 dark:text-slate-300 italic leading-relaxed mb-8">
                  "{t.quote}"
                </p>
              </div>
              <div className="flex items-center space-x-4 border-t border-slate-50 dark:border-slate-700 pt-6">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t.name}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
