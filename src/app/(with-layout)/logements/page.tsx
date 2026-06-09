import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Chambres & Logements" };

const logements = [
  { id: "L-001", nom: "Suite 3B", type: "Suite", etablissement: "Résidence Les Palmiers", prix: 85_000, statut: "Disponible", equipements: "Wi-Fi, Climatisation" },
  { id: "L-002", nom: "Appart T2", type: "Appartement", etablissement: "Appart'Hôtel Central", prix: 70_000, statut: "Réservé", equipements: "Cuisine, TV" },
  { id: "L-003", nom: "Studio 1A", type: "Studio", etablissement: "Villa Djemila", prix: 45_000, statut: "Occupé", equipements: "Douche, Wifi" },
  { id: "L-004", nom: "Chambre 12", type: "Chambre", etablissement: "Auberge du Sahel", prix: 18_000, statut: "En nettoyage", equipements: "Ventilateur" },
  { id: "L-005", nom: "Villa Complète", type: "Villa", etablissement: "Villa Djemila", prix: 240_000, statut: "En maintenance", equipements: "Piscine, Jardin" },
];

const STATUS_STYLE: Record<string, string> = {
  Disponible: "bg-green-100 text-green-700",
  Réservé: "bg-yellow-100 text-yellow-700",
  Occupé: "bg-blue-100 text-blue-700",
  "En nettoyage": "bg-purple-100 text-purple-700",
  "En maintenance": "bg-red-100 text-red-700",
};

export default function LogementsPage() {
  return (
    <>
      <Breadcrumb pageName="Chambres & Logements" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Total logements</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">{logements.length}</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Disponibles</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">2</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Occupation moyenne</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">61%</p>
        </div>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {[
                  "Réf.",
                  "Nom",
                  "Type",
                  "Établissement",
                  "Prix (FCFA)",
                  "Statut",
                  "Équipements",
                ].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {logements.map((l) => (
                <tr key={l.id} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-primary">{l.id}</td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{l.nom}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6 whitespace-nowrap">{l.type}</td>
                  <td className="px-5 py-4 whitespace-nowrap">{l.etablissement}</td>
                  <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{l.prix.toLocaleString("fr-FR")}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLE[l.statut] ?? ""}`}>{l.statut}</span>
                  </td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{l.equipements}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
