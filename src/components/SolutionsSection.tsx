import React from 'react';
import {
  LayoutDashboard,
  Smartphone,
  Cloud,
  Lock,
  Zap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { SOLUTIONS_DATA } from '../data/aryvokData';

interface SolutionsSectionProps {
  onOpenDemo: (solutionTitle: string) => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onOpenDemo }) => {
  const getProductIcon = (iconName: string) => {
    switch (iconName) {
      case 'LayoutDashboard':
        return <LayoutDashboard className="w-6 h-6 text-blue-600" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-indigo-600" />;
      case 'Cloud':
        return <Cloud className="w-6 h-6 text-cyan-600" />;
      case 'Lock':
        return <Lock className="w-6 h-6 text-emerald-600" />;
      default:
        return <Zap className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="solutions" className="py-20 md:py-28 bg-slate-50 text-slate-900 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 text-blue-800 text-xs font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-blue-600" />
            <span>Nos Plateformes Logicielles</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
            Solutions Métier Clé en Main
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Découvrez nos applications prêtes au déploiement pour optimiser la gestion, la sécurité et la transformation numérique de votre entreprise.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SOLUTIONS_DATA.map((sol) => (
            <div
              key={sol.id}
              id={`solution-card-${sol.id}`}
              className="bg-white border border-slate-200 hover:border-blue-500 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl group"
            >
              <div className="space-y-6">
                {/* Header with badge & icon */}
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:border-blue-300 transition-colors">
                    {getProductIcon(sol.iconName)}
                  </div>
                  {sol.badge && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 border border-blue-200 text-blue-700">
                      {sol.badge}
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {sol.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {sol.description}
                  </p>
                </div>

                {/* Feature Checklist */}
                <div className="space-y-2.5 pt-2">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Fonctionnalités clés:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {sol.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Demo details snippet */}
                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 italic">
                  "{sol.demoDetails}"
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-6 border-t border-slate-100">
                <button
                  id={`solution-demo-btn-${sol.id}`}
                  onClick={() => onOpenDemo(sol.title)}
                  className="w-full py-3 px-6 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Demander une démo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
