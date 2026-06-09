import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Réservations" };

const reservations = [
  { id: "RES-001", client: "Aïcha Coulibaly", logement: "Suite 3B — Les Palmiers", arrivee: "2025-06-10", depart: "2025-06-14", montant: 340_000, statut: "Confirmée" },
  { id: "RES-002", client: "Souleymane Diop", logement: "Chambre 5 — Sahel", arrivee: "2025-06-08", depart: "2025-06-09", montant: 18_000, statut: "En cours" },
  { id: "RES-003", client: "Yasmina Traoré", logement: "Studio 2C — Oasis", arrivee: "2025-06-12", depart: "2025-06-15", montant: 135_000, statut: "Confirmée" },
  { id: "RES-004", client: "Mamadou Bah", logement: "Villa Complète — Djemila", arrivee: "2025-06-20", depart: "2025-06-25", montant: 1_200_000, statut: "En attente" },
  { id: "RES-005", client: "Nadia Camara", logement: "Appart T2 — Central", arrivee: "2025-05-30", depart: "2025-06-05", montant: 420_000, statut: "Terminée" },
  { id: "RES-006", client: "Boubacar Koné", logement: "Chambre 12 — Sahel", arrivee: "2025-06-07", depart: "2025-06-08", montant: 18_000, statut: "Annulée" },
];

const STATUS_STYLE: Record<string, string> = {
  Confirmée: "bg-green-100 text-green-700",
  "En cours": "bg-blue-100 text-blue-700",
  "En attente": "bg-yellow-100 text-yellow-700",
  Terminée: "bg-gray-100 text-gray-600",
  Annulée: "bg-red-100 text-red-700",
};

export default function ReservationsPage() {
  return (
    <>
      <Breadcrumb pageName="Réservations" />

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Total</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">{reservations.length}</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Confirmées</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">{reservations.filter((r) => r.statut === "Confirmée").length}</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">En cours</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">{reservations.filter((r) => r.statut === "En cours").length}</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">En attente</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">{reservations.filter((r) => r.statut === "En attente").length}</p>
        </div>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-stroke dark:border-dark-3">
          <h2 className="text-lg font-bold text-dark dark:text-white">Toutes les réservations</h2>
          <Link href="/reservations/nouvelle" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-opacity-90">
            + Nouvelle
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {["Réf.", "Client", "Logement", "Arrivée", "Départ", "Montant (FCFA)", "Statut", "Actions"].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {reservations.map((r) => (
                <tr key={r.id} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-primary">{r.id}</td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{r.client}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6 whitespace-nowrap">{r.logement}</td>
                  <td className="px-5 py-4 whitespace-nowrap">{new Date(r.arrivee).toLocaleDateString("fr-FR")}</td>
                  <td className="px-5 py-4 whitespace-nowrap">{new Date(r.depart).toLocaleDateString("fr-FR")}</td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white">{r.montant.toLocaleString("fr-FR")}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLE[r.statut] ?? ""}`}>{r.statut}</span>
                  </td>
                  <td className="px-5 py-4 flex gap-2">
                    <button className="rounded-lg border border-primary px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary hover:text-white transition">Voir</button>
                    <button className="rounded-lg border border-red-400 px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 transition">Annuler</button>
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
