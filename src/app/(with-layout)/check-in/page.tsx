import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Check-in" };

const arrives = [
  { id: "RES-007", client: "Aïcha Coulibaly", logement: "Studio 2C — Oasis", arrivee: "2025-06-08", statut: "Prêt" },
  { id: "RES-008", client: "Souleymane Diop", logement: "Chambre 5 — Sahel", arrivee: "2025-06-08", statut: "Arrivé" },
  { id: "RES-009", client: "Yasmina Traoré", logement: "Suite 1A — Palmiers", arrivee: "2025-06-08", statut: "Attente" },
];

const STATUS_STYLE: Record<string, string> = {
  Prêt: "bg-green-100 text-green-700",
  Arrivé: "bg-blue-100 text-blue-700",
  Attente: "bg-yellow-100 text-yellow-700",
};

export default function CheckInPage() {
  return (
    <>
      <Breadcrumb pageName="Check-in" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Arrivées aujourd’hui</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Chambres prêtes</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">1</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Clients en attente</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">1</p>
        </div>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {[
                  "Réf.",
                  "Client",
                  "Logement",
                  "Arrivée",
                  "Statut",
                  "Actions",
                ].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {arrives.map((item) => (
                <tr key={item.id} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-primary">{item.id}</td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{item.client}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6 whitespace-nowrap">{item.logement}</td>
                  <td className="px-5 py-4 whitespace-nowrap">{new Date(item.arrivee).toLocaleDateString("fr-FR")}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLE[item.statut] ?? ""}`}>{item.statut}</span>
                  </td>
                  <td className="px-5 py-4">
                    <button className="rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white hover:bg-opacity-90">Enregistrer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
