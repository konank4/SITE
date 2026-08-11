import React from 'react';
import { Quote, Star, MessageSquareQuote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/aryvokData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider">
            <MessageSquareQuote className="w-3.5 h-3.5 text-blue-600" />
            <span>Témoignages & Confiance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Ce que dicen nos clients
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal">
            L'expertise et le professionnalisme de notre équipe font la différence pour les entreprises ivoiriennes
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              id={`testimonial-card-${item.id}`}
              className="bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/80 relative"
            >
              {/* Quote Icon Background */}
              <Quote className="w-10 h-10 text-slate-300 absolute top-6 right-6 opacity-60 pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(item.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-base text-slate-700 leading-relaxed italic font-normal">
                  {item.quote}
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-slate-200 flex items-center space-x-4">
                {/* Initials Avatar */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-base shadow-md">
                  {item.initials}
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-900">{item.author}</h4>
                  <p className="text-xs text-slate-500 font-medium">
                    {item.role}, <span className="text-blue-700">{item.company}</span> — {item.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
