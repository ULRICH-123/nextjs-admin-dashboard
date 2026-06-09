import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Cautions" };

const cautions = [
  { id: "DEP-001", client: "Aïcha Coulibaly", reservation: "RES-007", montant: 50_000, date: "2025-06-08", statut: "Remboursée" },
  { id: "DEP-002", client: "Oumar Kane", reservation: "RES-010", montant: 80_000, date: "2025-06-08", statut: "En attente" },
  { id: "DEP-003", client: "Amina Sow", reservation: "RES-011", montant: 30_000, date: "2025-06-08", statut: "Échouée" },
];

const STATUT_STYLE: Record<string, string> = {
  Remboursée: "bg-green-100 text-green-700",
  "En attente": "bg-yellow-100 text-yellow-700",
  Échouée: "bg-red-100 text-red-700",
};

export default function CautionsPage() {
  return (
    <>
      <Breadcrumb pageName="Cautions" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Cautions actives</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Montant total</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">160 000</p>
          <p className="text-xs text-gray-400">FCFA</p>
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
                  "Réservation",
                  "Montant (FCFA)",
                  "Date",
                  "Statut",
                ].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {cautions.map((c) => (
                <tr key={c.id} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-primary">{c.id}</td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{c.client}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6 whitespace-nowrap">{c.reservation}</td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{c.montant.toLocaleString("fr-FR")}</td>
                  <td className="px-5 py-4 whitespace-nowrap">{new Date(c.date).toLocaleDateString("fr-FR")}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUT_STYLE[c.statut] ?? ""}`}>{c.statut}</span>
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
