"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Brush,
  Calendar,
  ChevronDown,
  CreditCard,
  ListChecks,
  MessageCircle,
  PiggyBank,
  Server,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";

// --- CONFIGURATION DES MODULES ---
const MODULES = [
  {
    id: "P0",
    title: "Structure & Opérations (Ops)",
    price: 2500,
    durationDays: 5,
    mandatory: true,
    defi: "Lancer sans infrastructure ou site vitrine limite l'acquisition et la confiance des utilisateurs.",
    solution: "Mise en place de l'écosystème : serveurs sécurisés, site vitrine et pilotage agile.",
    features: [
      "Site Web Vitrine moderne (Acquisition client)",
      "Infrastructure Cloud & DevOps (Hébergement)",
      "Sécurisation & Chiffrement des données",
      "Pilotage de projet Agile & Assurance Qualité",
    ],
    icon: <Server className="w-6 h-6" />,
  },
  {
    id: "P0.5",
    title: "Étude UX & Design Inclusif",
    price: 7500,
    durationDays: 15,
    mandatory: true,
    defi: "L'interface doit être comprise par tous, y compris les profils peu habitués aux outils numériques.",
    solution: "Conception de parcours 'Zéro friction' basés sur la spécification.",
    features: [
      "User Journey Mapping (parcours onboarding & crédit)",
      "Prototypage haute fidélité (Desktop & Mobile)",
      "Tests utilisateurs sur les flux critiques (Transfert/KYC)",
    ],
    icon: <Brush className="w-6 h-6" />,
  },
  {
    id: "P1",
    title: "MVP & Back-office Fondamental",
    price: 22500,
    durationDays: 59,
    mandatory: true,
    defi: "L'onboarding est souvent perçu comme long, provoquant l'abandon des utilisateurs.",
    solution: "Inscription ultra-rapide (< 3 min) avec langage simple et barre de progression.",
    features: [
      "Inscription par numéro/OTP & KYC simplifié",
      "Interface Home avec solde prioritaire",
      "Actions de transfert en 1-2 clics",
      "Console Admin pour validation KYC et audit des flux",
    ],
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    id: "P2",
    title: "Hub de Services & Factures",
    price: 11000,
    durationDays: 29,
    mandatory: false,
    defi: "Les erreurs de saisie des factures sont fréquentes et frustrantes.",
    solution: "Centraliser les paiements avec scan intelligent de référence.",
    features: [
      "Paiement multi-services (EDF, Eau, Internet)",
      "Scan de référence facture ou compteur",
      "Enregistrement des bénéficiaires favoris",
      "Historique dédié et notifications de confirmation",
    ],
    icon: <Zap className="w-6 h-6" />,
  },
  {
    id: "P3",
    title: "Cartes Virtuelles & QR Code",
    price: 10000,
    durationDays: 26,
    mandatory: false,
    defi: "Besoin de sécurité pour les achats en ligne sans compte bancaire traditionnel.",
    solution: "Génération de cartes virtuelles avec contrôle total (gel/déblocage).",
    features: [
      "Création de cartes virtuelles VISA/MC instantanées",
      "Gestion des plafonds et masquage des données",
      "Paiement par scan de QR Code pour les marchands",
      "Partage des reçus via WhatsApp ou SMS",
    ],
    icon: <CreditCard className="w-6 h-6" />,
  },
  {
    id: "P4",
    title: "Microcrédit Transparent",
    price: 10000,
    durationDays: 26,
    mandatory: false,
    defi: "Le manque de clarté sur le coût réel provoque une méfiance.",
    solution: "Affichage fixe de la mensualité et du coût total du crédit.",
    features: [
      "Simulateur dynamique (montant et durée)",
      "Affichage clair de l'intérêt et du coût total",
      "Dashboard de suivi : reste à payer et échéances",
      "Notifications de rappel avant échéance",
    ],
    icon: <PiggyBank className="w-6 h-6" />,
  },
];

const formatDate = (date: Date) =>
  date.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });

export default function CompleteFintechSite() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["P0", "P0.5", "P1"]);
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [expandedModule, setExpandedModule] = useState<string | null>("P0.5");

  const { finalPrice, roadmapData, selectedModulesList } = useMemo(() => {
    const selectedModules = MODULES.filter((m) => selectedIds.includes(m.id));
    const price = selectedModules.reduce((acc, curr) => acc + curr.price, 0);

    let currentStartDate = new Date(startDate);
    const roadmap = selectedModules.map((m) => {
      const start = new Date(currentStartDate);
      const end = new Date(start);
      end.setDate(start.getDate() + m.durationDays);
      currentStartDate = new Date(end);
      currentStartDate.setDate(currentStartDate.getDate() + 1);

      return { ...m, startFmt: formatDate(start), endFmt: formatDate(end) };
    });

    return { finalPrice: price, roadmapData: roadmap, selectedModulesList: selectedModules };
  }, [selectedIds, startDate]);

  const toggleModule = (id: string) => {
    if (id === "P0" || id === "P0.5" || id === "P1") return;
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const handleConfirm = () => {
    const message = `Bonjour, je valide l'offre FinTech.\nInvestissement Total : ${finalPrice.toLocaleString()} € HT.\nLivraison finale prévue : ${roadmapData[roadmapData.length - 1].endFmt}.`;
    window.open(`https://wa.me/33600000000?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans pb-20 selection:bg-blue-500/30">
      {/* --- PARTIE 1 : VOTRE BESOIN --- */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center mb-8">
            <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-[0.2em]">
              Votre besoin
            </span>
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">
            Finance <span className="text-blue-500 italic">Sans Frontières.</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-16">
            Concevoir une application mobile inclusive pour répondre aux défis de l'onboarding rapide et de l'accès au microcrédit transparent.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md">
              <Zap className="text-yellow-400 mx-auto mb-4" />
              <h3 className="font-bold text-white mb-1 uppercase text-[10px] tracking-widest text-center">
                Onboarding
              </h3>
              <p className="text-sm text-slate-500 italic text-center">&lt; 3 minutes</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md">
              <Users className="text-emerald-400 mx-auto mb-4" />
              <h3 className="font-bold text-white mb-1 uppercase text-[10px] tracking-widest text-center">
                Accessibilité
              </h3>
              <p className="text-sm text-slate-500 italic text-center">Low Literacy Friendly</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md">
              <ShieldCheck className="text-blue-400 mx-auto mb-4" />
              <h3 className="font-bold text-white mb-1 uppercase text-[10px] tracking-widest text-center">
                Confiance
              </h3>
              <p className="text-sm text-slate-500 italic text-center">Zéro info cachée</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2 : NOTRE OFFRE --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="mb-6">
            <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-[0.2em]">
              Notre offre
            </span>
          </div>
          {MODULES.map((module) => (
            <div
              key={module.id}
              onClick={() => toggleModule(module.id)}
              className={`rounded-[2rem] border-2 transition-all cursor-pointer overflow-hidden ${
                selectedIds.includes(module.id)
                  ? "bg-blue-600/5 border-blue-500/50 shadow-xl"
                  : "bg-slate-900/40 border-white/5 opacity-60"
              }`}
            >
              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`p-3 rounded-xl ${
                      selectedIds.includes(module.id)
                        ? "bg-blue-500 text-white"
                        : "bg-slate-800 text-slate-500"
                    }`}
                  >
                    {module.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-white">{module.title}</h3>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black mt-1">
                      {module.durationDays} jours de production
                    </div>
                  </div>
                  <div className="text-right font-mono font-bold text-blue-400 text-xl">
                    {module.price.toLocaleString()} €
                  </div>
                </div>
                <div className="pl-16">
                  <p className="text-sm text-slate-400 italic mb-4 leading-relaxed">
                    {module.solution}
                  </p>
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      setExpandedModule(expandedModule === module.id ? null : module.id);
                    }}
                    className="text-[10px] font-black text-blue-500 uppercase flex items-center gap-1"
                  >
                    Détails techniques{" "}
                    {expandedModule === module.id ? (
                      <ChevronDown className="rotate-180 w-3" />
                    ) : (
                      <ChevronDown className="w-3" />
                    )}
                  </button>
                  <AnimatePresence>
                    {expandedModule === module.id && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0 }}
                        className="overflow-hidden mt-6 space-y-2"
                      >
                        {module.features.map((feature) => (
                          <li
                            key={feature}
                            className="text-xs text-slate-300 flex items-center gap-3 bg-white/[0.03] p-3 rounded-xl border border-white/5"
                          >
                            <ListChecks className="w-4 h-4 text-blue-500" /> {feature}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- RÉCAPITULATIF & ROADMAP --- */}
        <div className="lg:col-span-5">
          <div className="sticky top-10 space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-slate-900 border border-white/10 shadow-2xl text-center">
              <h3 className="text-xl font-bold mb-8 text-white text-center">Investissement Total</h3>
              <div className="space-y-3 mb-8">
                <AnimatePresence mode="popLayout">
                  {selectedModulesList.map((module) => (
                    <motion.div
                      key={module.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex justify-between text-xs font-medium"
                    >
                      <span className="text-slate-400">{module.title}</span>
                      <span className="text-white font-mono">{module.price.toLocaleString()} €</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                <span className="text-xs font-bold uppercase text-slate-500 tracking-widest text-center">
                  Total HT
                </span>
                <motion.span key={finalPrice} className="text-4xl font-black text-white text-center">
                  {finalPrice.toLocaleString()} €
                </motion.span>
              </div>
              <button
                onClick={handleConfirm}
                className="group w-full mt-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg transition-all shadow-lg shadow-blue-500/25 text-center"
              >
                Valider via WhatsApp{" "}
                <MessageCircle className="ml-2 inline w-6 h-6 group-hover:scale-110 transition-transform" />
              </button>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-slate-900/50 border border-white/5 backdrop-blur-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-lg font-bold text-white flex items-center gap-2 text-center">
                  <Calendar className="w-5 h-5 text-blue-500" /> Échéancier
                </h3>
                <input
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  className="bg-slate-800 border border-white/10 rounded-lg px-2 py-1 text-[10px] font-bold text-blue-400 focus:outline-none text-center"
                />
              </div>
              <div className="relative border-l-2 border-blue-500/20 ml-2 space-y-10">
                {roadmapData.map((phase, index) => (
                  <div key={phase.id} className="relative pl-8">
                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-blue-500 rounded-full border-4 border-[#020617] text-center" />
                    <div className="text-[10px] font-black text-blue-500 uppercase mb-1 text-center">
                      {phase.durationDays}J — Phase {index + 1}
                    </div>
                    <h4 className="text-sm font-bold text-white text-center">{phase.title}</h4>
                    <div className="mt-2 text-[10px] font-bold flex flex-col gap-1 text-center">
                      <span className="text-emerald-500 uppercase tracking-tighter text-center">
                        Début : {phase.startFmt}
                      </span>
                      <span className="text-blue-400 uppercase tracking-tighter text-center">
                        Livraison : {phase.endFmt}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
