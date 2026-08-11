import React, { useState } from 'react';
import { GraduationCap, Database, ShieldCheck, Cpu, CheckCircle2, ArrowRight, X, Sparkles } from 'lucide-react';
import { SERVICES_DATA } from '../data/aryvokData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onOpenQuote: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-7 h-7 text-blue-400" />;
      case 'Database':
        return <Database className="w-7 h-7 text-indigo-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-7 h-7 text-emerald-400" />;
      case 'Cpu':
        return <Cpu className="w-7 h-7 text-cyan-400" />;
      default:
        return <Cpu className="w-7 h-7 text-blue-400" />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Domaines d'Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Nos Services
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Des solutions complètes pour répondre à tous vos besoins informatiques
          </p>
        </div>

        {/* 4 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/80 group relative overflow-hidden"
            >
              {/* Subtle Corner Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-full pointer-events-none" />

              <div className="space-y-6 relative z-10">
                {/* Icon Badge */}
                <div className="w-14 h-14 rounded-2xl bg-blue-50/80 border border-blue-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-100 transition-all shadow-sm">
                  {getIcon(service.iconName)}
                </div>

                {/* Title & Description */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Key Points Preview */}
                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {service.details.slice(0, 2).map((detail, idx) => (
                    <li key={idx} className="text-xs text-slate-500 flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Link */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  id={`service-more-btn-${service.id}`}
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1.5 transition-colors"
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  id={`service-quote-btn-${service.id}`}
                  onClick={() => onOpenQuote(service.title)}
                  className="text-xs px-2.5 py-1 rounded bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 transition-all font-medium"
                >
                  Devis
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div id="service-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                {getIcon(selectedService.iconName)}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">{selectedService.title}</h3>
                <p className="text-sm text-slate-500">{selectedService.description}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-blue-700 uppercase tracking-wider">
                Ce que comprend notre prestation:
              </h4>
              <div className="grid grid-cols-1 gap-2.5">
                {selectedService.details.map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-emerald-700 uppercase tracking-wider">
                Bénéfices pour votre entreprise:
              </h4>
              <ul className="space-y-2">
                {selectedService.benefits.map((benefit, idx) => (
                  <li key={idx} className="text-sm text-slate-600 flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onOpenQuote(title);
                }}
                className="px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-600/20 flex items-center space-x-2"
              >
                <span>Demander un devis pour {selectedService.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
