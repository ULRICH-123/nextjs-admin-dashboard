import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Rapports" };

const rapports = [
  { nom: "Taux d'occupation", valeur: "78%", periode: "Dernier mois" },
  { nom: "Revenus par établissement", valeur: "1 520 000 FCFA", periode: "Dernier trimestre" },
  { nom: "Analyse des dépenses", valeur: "430 000 FCFA", periode: "Dernier trimestre" },
];

const rapportsDetail = [
  { periode: "Mensuel", description: "Occupation, revenus et dépenses du mois" },
  { periode: "Annuel", description: "Performance globale et rentabilité" },
  { periode: "Par chambre", description: "Revenu moyen par type de logement" },
];

export default function RapportsPage() {
  return (
    <>
      <Breadcrumb pageName="Rapports" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {rapports.map((item) => (
          <div key={item.nom} className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
            <p className="text-sm text-gray-500 dark:text-dark-6">{item.nom}</p>
            <p className="mt-1 text-2xl font-bold text-dark dark:text-white">{item.valeur}</p>
            <p className="text-xs text-gray-400">{item.periode}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card p-6">
        <h2 className="text-lg font-bold text-dark dark:text-white">Types de rapports</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {rapportsDetail.map((item) => (
            <div key={item.periode} className="rounded-lg bg-gray-2 p-5 dark:bg-dark-2">
              <p className="text-sm font-semibold text-dark dark:text-white">{item.periode}</p>
              <p className="mt-2 text-sm text-gray-500 dark:text-dark-6">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
