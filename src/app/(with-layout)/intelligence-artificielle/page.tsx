import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Intelligence Artificielle" };

const features = [
  { titre: "Prévision des réservations", description: "Analyse les tendances et anticipe le taux d’occupation." },
  { titre: "Recommandation des prix", description: "Propose des tarifs dynamiques selon la demande." },
  { titre: "Assistant virtuel", description: "Aide à piloter les opérations et à générer des rapports automatiques." },
];

export default function IntelligenceArtificiellePage() {
  return (
    <>
      <Breadcrumb pageName="Intelligence Artificielle" />

      <div className="mb-6 rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
        <h2 className="text-lg font-bold text-dark dark:text-white">Version Premium IA</h2>
        <p className="mt-3 text-sm text-gray-500 dark:text-dark-6">
          Cette page présente les cas d’usage IA pour l’optimisation des réservations, la tarification intelligente et les rapports prédictifs.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.titre} className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
            <h3 className="text-lg font-semibold text-dark dark:text-white">{feature.titre}</h3>
            <p className="mt-3 text-sm text-gray-500 dark:text-dark-6">{feature.description}</p>
          </div>
        ))}
      </div>
    </>
  );
}
