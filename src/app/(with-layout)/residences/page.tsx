import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Résidences" };

const residences = [
  { id: "RSD-001", nom: "Résidence Les Palmiers", type: "Résidence meublée", ville: "Dakar", chambres: 12, taux: 75, statut: "Active" },
  { id: "RSD-002", nom: "Appart'Hôtel Central", type: "Appartements meublés", ville: "Abidjan", chambres: 8, taux: 62, statut: "Active" },
  { id: "RSD-003", nom: "Villa Djemila", type: "Villa", ville: "Bamako", chambres: 5, taux: 80, statut: "Active" },
  { id: "RSD-004", nom: "Auberge du Sahel", type: "Auberge", ville: "Ouagadougou", chambres: 20, taux: 45, statut: "Inactive" },
];

export default function ResidencesPage() {
  return (
    <>
      <Breadcrumb pageName="Résidences" />

      <div className="mb-6 flex items-center justify-between">
        <div className="grid gap-4 sm:grid-cols-3 flex-1 mr-4">
          <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
            <p className="text-sm text-gray-500 dark:text-dark-6">Total établissements</p>
            <p className="mt-1 text-2xl font-bold text-dark dark:text-white">{residences.length}</p>
          </div>
          <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
            <p className="text-sm text-gray-500 dark:text-dark-6">Actifs</p>
            <p className="mt-1 text-2xl font-bold text-dark dark:text-white">{residences.filter((r) => r.statut === "Active").length}</p>
          </div>
          <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
            <p className="text-sm text-gray-500 dark:text-dark-6">Total chambres</p>
            <p className="mt-1 text-2xl font-bold text-dark dark:text-white">{residences.reduce((a, r) => a + r.chambres, 0)}</p>
          </div>
        </div>
        <Link
          href="/residences/ajouter"
          className="shrink-0 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-opacity-90"
        >
          + Ajouter
        </Link>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {["Réf.", "Nom", "Type", "Ville", "Chambres", "Taux occ.", "Statut", "Actions"].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {residences.map((r) => (
                <tr key={r.id} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-primary">{r.id}</td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{r.nom}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6 whitespace-nowrap">{r.type}</td>
                  <td className="px-5 py-4 whitespace-nowrap">{r.ville}</td>
                  <td className="px-5 py-4">{r.chambres}</td>
                  <td className="px-5 py-4">{r.taux}%</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${r.statut === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {r.statut}
                    </span>
                  </td>
                  <td className="px-5 py-4 flex gap-2">
                    <button className="rounded-lg border border-primary px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary hover:text-white transition">Voir</button>
                    <button className="rounded-lg border border-stroke px-3 py-1.5 text-xs font-medium text-dark dark:text-white dark:border-dark-3 hover:bg-gray-2 dark:hover:bg-dark-2 transition">Modifier</button>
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
