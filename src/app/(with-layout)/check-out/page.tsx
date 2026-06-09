import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Check-out" };

const departs = [
  { id: "RES-002", client: "Oumar Kane", logement: "Appart T3 — Palmiers", depart: "2025-06-08", montant: 190_000, statut: "Préparé" },
  { id: "RES-010", client: "Amina Sow", logement: "Villa 2 — Djemila", depart: "2025-06-08", montant: 420_000, statut: "En cours" },
  { id: "RES-011", client: "Mamadou Traoré", logement: "Chambre 7 — Sahel", depart: "2025-06-08", montant: 60_000, statut: "Arrivé" },
];

const STATUS_STYLE: Record<string, string> = {
  Préparé: "bg-green-100 text-green-700",
  "En cours": "bg-blue-100 text-blue-700",
  Arrivé: "bg-yellow-100 text-yellow-700",
};

export default function CheckOutPage() {
  return (
    <>
      <Breadcrumb pageName="Check-out" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Départs aujourd’hui</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Factures à générer</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">2</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Remboursements</p>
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
                  "Départ",
                  "Montant (FCFA)",
                  "Statut",
                ].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {departs.map((item) => (
                <tr key={item.id} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-primary">{item.id}</td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{item.client}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6 whitespace-nowrap">{item.logement}</td>
                  <td className="px-5 py-4 whitespace-nowrap">{new Date(item.depart).toLocaleDateString("fr-FR")}</td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{item.montant.toLocaleString("fr-FR")}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLE[item.statut] ?? ""}`}>{item.statut}</span>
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
