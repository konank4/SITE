import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Cpu, Users, Award, Sparkles, Code2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/aryvokData';

interface HeroProps {
  onOpenDemo: () => void;
  onOpenQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemo, onOpenQuote }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="accueil" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-white text-slate-900">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-blue-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(15,23,42,0.8) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Eyebrow Tag */}
            <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs sm:text-sm font-semibold tracking-wide shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>{COMPANY_INFO.tagline}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-teal-600 to-emerald-600">
                Expertise IT &amp; Solutions Numériques
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-lg sm:text-xl text-slate-700 max-w-2xl font-medium leading-relaxed">
              ARYVOK accompagne les entreprises dans leur transformation digitale avec des services spécialisés
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-discover-btn"
                onClick={() => scrollTo('solutions')}
                className="inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl text-base font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-xl shadow-blue-600/20 hover:shadow-blue-600/30 transition-all transform hover:-translate-y-0.5"
              >
                <span>Découvrir nos solutions</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                id="hero-projects-btn"
                onClick={() => scrollTo('projets')}
                className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl text-base font-semibold text-slate-700 bg-slate-100 border border-slate-200 hover:bg-slate-200/80 hover:text-slate-900 transition-all"
              >
                <span>Voir nos projets</span>
              </button>
            </div>

            {/* Quick Guarantees */}
            <div className="pt-4 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-medium text-slate-600">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>Expertise locale & internationale</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>Sécurité & Chiffrement certifiés</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>Accompagnement 24/7</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card / Graphic Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-2xl shadow-slate-200/60 group">
              {/* Image Banner */}
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                  src={COMPANY_INFO.heroImage}
                  alt="ARYVOK Transformation Digitale"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                
                {/* Floating Status Badge */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-900 flex items-center space-x-2 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>Abidjan, Côte d'Ivoire</span>
                </div>
              </div>

              {/* Card Footer Summary */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                    <Code2 className="w-4 h-4 text-blue-600" />
                    <span>Solutions IT Clé en Main</span>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 font-mono font-semibold border border-blue-200">
                    v3.2 PRO
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Conception logicielle, architecture cloud hybride, sécurisation SI et transfert de compétences pour entreprises exigeantes.
                </p>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center space-x-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Conforme ISO / APDP</span>
                  </span>
                  <button
                    onClick={onOpenQuote}
                    className="text-blue-600 font-semibold hover:underline flex items-center space-x-1"
                  >
                    <span>Demander un devis</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Stats Counter Section */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-slate-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {COMPANY_INFO.stats.map((stat, idx) => (
              <div
                key={idx}
                id={`hero-stat-card-${idx}`}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all text-center sm:text-left space-y-1 group"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 font-mono">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500">
                  {stat.subtext}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
