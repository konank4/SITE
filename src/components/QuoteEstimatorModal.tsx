import React, { useState } from 'react';
import { X, Calculator, CheckCircle2, Send, Loader2, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import { QuoteEstimateRequest } from '../types';

interface QuoteEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const QuoteEstimatorModal: React.FC<QuoteEstimatorModalProps> = ({
  isOpen,
  onClose,
  initialService,
}) => {
  const [serviceType, setServiceType] = useState<string>(initialService || 'Développement Application Web/Mobile');
  const [projectScope, setProjectScope] = useState<string>('PME (Moyenne Échelle)');
  const [timeline, setTimeline] = useState<string>('1 à 2 mois');
  const [budgetRange, setBudgetRange] = useState<string>('1.5M - 3M FCFA');
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleEstimate = () => {
    if (serviceType.includes('Sécurité') || serviceType.includes('Audit')) {
      if (projectScope === 'Starter / Petit projet') setBudgetRange('500k - 1M FCFA');
      else if (projectScope === 'PME (Moyenne Échelle)') setBudgetRange('1.5M - 2.5M FCFA');
      else setBudgetRange('3.5M FCFA+');
    } else if (serviceType.includes('Formation')) {
      if (projectScope === 'Starter / Petit projet') setBudgetRange('300k - 800k FCFA');
      else if (projectScope === 'PME (Moyenne Échelle)') setBudgetRange('1M - 2M FCFA');
      else setBudgetRange('2.5M FCFA+');
    } else if (serviceType.includes('Cloud') || serviceType.includes('Architecture')) {
      if (projectScope === 'Starter / Petit projet') setBudgetRange('800k - 1.5M FCFA');
      else if (projectScope === 'PME (Moyenne Échelle)') setBudgetRange('2M - 4M FCFA');
      else setBudgetRange('5M FCFA+');
    } else {
      if (projectScope === 'Starter / Petit projet') setBudgetRange('1M - 2M FCFA');
      else if (projectScope === 'PME (Moyenne Échelle)') setBudgetRange('2.5M - 5M FCFA');
      else setBudgetRange('6M FCFA+');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    if (!fullName || !email) {
      setErrorMsg('Veuillez renseigner votre nom et votre email.');
      return;
    }

    setIsLoading(true);

    try {
      const payload: QuoteEstimateRequest = {
        serviceType,
        projectScope,
        timeline,
        budgetRange,
        fullName,
        email,
        company,
        notes,
      };

      const response = await fetch('/api/quote-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMsg(data.message);
        setTimeout(() => {
          setSuccessMsg(null);
          onClose();
        }, 2500);
      } else {
        setErrorMsg(data.error || 'Erreur lors de l\'envoi du devis.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Problème de connexion avec le serveur.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl max-h-[92vh] overflow-y-auto text-slate-900">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5 text-blue-600" />
            <span>Simulateur de Devis Instantané</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Estimez votre Projet IT ARYVOK</h3>
          <p className="text-xs text-slate-500">
            Sélectionnez vos critères pour obtenir une estimation budgétaire indicative.
          </p>
        </div>

        {/* Alerts */}
        {successMsg && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center space-x-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center space-x-2.5">
            <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Step 1: Service Type */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">1. Type de prestation</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Développement Application Web/Mobile',
                'Architecture Cloud Hybride & DevOps',
                'Audit Sécurité & Pen-testing',
                'Gestion & Optimisation Base de Données',
                'Formation & Transfert de Compétences',
              ].map((st) => (
                <button
                  type="button"
                  key={st}
                  onClick={() => {
                    setServiceType(st);
                    handleEstimate();
                  }}
                  className={`p-3 rounded-xl text-xs font-medium text-left border transition-all ${
                    serviceType === st
                      ? 'bg-blue-50 text-blue-700 border-blue-500 font-bold'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Scale */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">2. Échelle du projet</label>
              <select
                value={projectScope}
                onChange={(e) => {
                  setProjectScope(e.target.value);
                  handleEstimate();
                }}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium focus:outline-none focus:border-blue-600"
              >
                <option value="Starter / Petit projet">Starter / Petit projet (MVP, module spécifique)</option>
                <option value="PME (Moyenne Échelle)">PME (Application cœur de métier, 50-200 users)</option>
                <option value="Grande Entreprise / Institutionnel">Grande Entreprise / Institutionnel (Multi-sites, HA)</option>
              </select>
            </div>

            {/* Step 3: Timeline */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">3. Délai souhaité</label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium focus:outline-none focus:border-blue-600"
              >
                <option value="Moins de 1 mois">Urgent (Moins de 1 mois)</option>
                <option value="1 à 2 mois">Standard (1 à 2 mois)</option>
                <option value="3 à 6 mois">Étendue (3 à 6 mois)</option>
              </select>
            </div>
          </div>

          {/* Budget Estimation Badge */}
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-600 block font-semibold">Fourchette estimée indicative:</span>
              <span className="text-xl font-extrabold text-blue-700 font-mono">
                {budgetRange}
              </span>
            </div>
            <div className="text-right text-xs text-slate-500">
              <span className="block font-medium">Inclus: Audit + Support 3 mois</span>
            </div>
          </div>

          {/* User Contact Details */}
          <div className="space-y-3 pt-2 border-t border-slate-200">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Recevoir l'étude complète par email
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Votre nom *"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-blue-600"
              />
              <input
                type="email"
                placeholder="Votre email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-blue-600"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Entreprise (Optionnel)"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-blue-600"
              />
              <input
                type="text"
                placeholder="Précisions / besoins spécifiques..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-md shadow-blue-600/20 transition-all flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Transmission du devis...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Envoyer ma demande d'estimation</span>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
};
