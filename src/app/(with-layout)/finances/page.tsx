import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Gestion financière" };

const transactions = [
  { id: "TRX-001", description: "Réservation Suite 3B", montant: 350_000, type: "Revenu", date: "2025-06-01", statut: "Validé" },
  { id: "TRX-002", description: "Achat linge de maison", montant: 45_000, type: "Dépense", date: "2025-06-02", statut: "Validé" },
  { id: "TRX-003", description: "Paiement personnel", montant: 120_000, type: "Dépense", date: "2025-06-03", statut: "En attente" },
  { id: "TRX-004", description: "Réservation Appart T2", montant: 280_000, type: "Revenu", date: "2025-06-04", statut: "Validé" },
];

const TYPE_STYLE: Record<string, string> = {
  Revenu: "text-emerald-600",
  Dépense: "text-red-600",
};

export default function FinancesPage() {
  return (
    <>
      <Breadcrumb pageName="Gestion financière" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Revenus</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">630 000</p>
          <p className="text-xs text-gray-400">FCFA</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Dépenses</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">165 000</p>
          <p className="text-xs text-gray-400">FCFA</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Bénéfice net</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">465 000</p>
          <p className="text-xs text-gray-400">FCFA</p>
        </div>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="p-5 border-b border-stroke dark:border-dark-3">
          <h2 className="text-lg font-bold text-dark dark:text-white">Journal des transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {[
                  "Réf.",
                  "Description",
                  "Montant",
                  "Type",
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
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-primary">{t.id}</td>
                  <td className="px-5 py-4 text-dark dark:text-white">{t.description}</td>
                  <td className={`px-5 py-4 font-medium ${TYPE_STYLE[t.type]}`}>{t.montant.toLocaleString("fr-FR")}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{t.type}</td>
                  <td className="px-5 py-4 whitespace-nowrap">{new Date(t.date).toLocaleDateString("fr-FR")}</td>
                  <td className="px-5 py-4 text-sm font-medium text-primary">{t.statut}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
