import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Housekeeping" };

const tâches = [
  { chambre: "Chambre 12", équipe: "Nettoyage A", statut: "Programmé", priorité: "Haute" },
  { chambre: "Suite 3B", équipe: "Nettoyage B", statut: "En cours", priorité: "Moyenne" },
  { chambre: "Appart T2", équipe: "Nettoyage C", statut: "Complété", priorité: "Basse" },
];

const STATUS_STYLE: Record<string, string> = {
  Programmé: "bg-yellow-100 text-yellow-700",
  "En cours": "bg-blue-100 text-blue-700",
  Complété: "bg-green-100 text-green-700",
};

export default function HousekeepingPage() {
  return (
    <>
      <Breadcrumb pageName="Housekeeping" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Tâches planifiées</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Équipes actives</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Qualité</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">97%</p>
        </div>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {[
                  "Chambre",
                  "Équipe",
                  "Statut",
                  "Priorité",
                ].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {tâches.map((t) => (
                <tr key={t.chambre} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-dark dark:text-white">{t.chambre}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{t.équipe}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLE[t.statut] ?? ""}`}>{t.statut}</span>
                  </td>
                  <td className="px-5 py-4 text-dark dark:text-white">{t.priorité}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
