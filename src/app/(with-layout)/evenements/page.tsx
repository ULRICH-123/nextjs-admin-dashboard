import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Salles & Événements" };

const salles = [
  { nom: "Salle Conférence A", type: "Conférence", capacite: 80, statut: "Disponible" },
  { nom: "Salle Séminaire B", type: "Séminaire", capacite: 45, statut: "Réservée" },
  { nom: "Terrasse privée", type: "Événement privé", capacite: 30, statut: "Disponible" },
];

const STATUT_STYLE: Record<string, string> = {
  Disponible: "bg-green-100 text-green-700",
  Réservée: "bg-yellow-100 text-yellow-700",
};

export default function EvenementsPage() {
  return (
    <>
      <Breadcrumb pageName="Salles & Événements" />

      <div className="mb-6 rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm text-gray-500 dark:text-dark-6">Salles gérées</p>
            <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-dark-6">Réservations</p>
            <p className="mt-1 text-2xl font-bold text-dark dark:text-white">1</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-dark-6">Événements ce mois</p>
            <p className="mt-1 text-2xl font-bold text-dark dark:text-white">2</p>
          </div>
        </div>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {[
                  "Salle",
                  "Type",
                  "Capacité",
                  "Statut",
                ].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {salles.map((salle) => (
                <tr key={salle.nom} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-dark dark:text-white">{salle.nom}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{salle.type}</td>
                  <td className="px-5 py-4">{salle.capacite}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUT_STYLE[salle.statut] ?? ""}`}>{salle.statut}</span>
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
