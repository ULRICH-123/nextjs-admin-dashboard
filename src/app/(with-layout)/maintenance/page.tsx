import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Maintenance" };

const interventions = [
  { id: "MT-001", logement: "Villa Complète", panne: "Climatisation", date: "2025-06-07", statut: "En cours", coût: 65_000 },
  { id: "MT-002", logement: "Studio 1A", panne: "Fuite eau", date: "2025-06-06", statut: "Planifié", coût: 30_000 },
  { id: "MT-003", logement: "Chambre 12", panne: "Électricité", date: "2025-06-05", statut: "Complété", coût: 18_000 },
];

const STATUS_STYLE: Record<string, string> = {
  Planifié: "bg-yellow-100 text-yellow-700",
  "En cours": "bg-blue-100 text-blue-700",
  Complété: "bg-green-100 text-green-700",
};

export default function MaintenancePage() {
  return (
    <>
      <Breadcrumb pageName="Maintenance" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Interventions actives</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Coût estimé</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">113 000</p>
          <p className="text-xs text-gray-400">FCFA</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Équipements suivis</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">5</p>
        </div>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {[
                  "Réf.",
                  "Logement",
                  "Panne",
                  "Date",
                  "Statut",
                  "Coût",
                ].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {interventions.map((item) => (
                <tr key={item.id} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-primary">{item.id}</td>
                  <td className="px-5 py-4 text-dark dark:text-white">{item.logement}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{item.panne}</td>
                  <td className="px-5 py-4 whitespace-nowrap">{new Date(item.date).toLocaleDateString("fr-FR")}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLE[item.statut] ?? ""}`}>{item.statut}</span>
                  </td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{item.coût.toLocaleString("fr-FR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
