import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Personnel" };

const staff = [
  { id: 1, nom: "Moussa Keita", role: "Réceptionniste", statut: "Actif", dernierPointage: "2025-06-08 08:00" },
  { id: 2, nom: "Nadia Bah", role: "Femme de chambre", statut: "En service", dernierPointage: "2025-06-08 09:00" },
  { id: 3, nom: "Cheikh Diouf", role: "Technicien maintenance", statut: "Disponible", dernierPointage: "2025-06-08 07:45" },
  { id: 4, nom: "Awa Traoré", role: "Chef de réception", statut: "Actif", dernierPointage: "2025-06-08 08:15" },
];

const STATUT_STYLE: Record<string, string> = {
  Actif: "bg-green-100 text-green-700",
  "En service": "bg-blue-100 text-blue-700",
  Disponible: "bg-yellow-100 text-yellow-700",
};

export default function PersonnelPage() {
  return (
    <>
      <Breadcrumb pageName="Personnel" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Employés</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">4</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Rôles</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">4</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Pointage actif</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {[
                  "ID",
                  "Nom",
                  "Rôle",
                  "Statut",
                  "Dernier pointage",
                ].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {staff.map((member) => (
                <tr key={member.id} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-primary">{member.id}</td>
                  <td className="px-5 py-4 text-dark dark:text-white">{member.nom}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{member.role}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUT_STYLE[member.statut] ?? ""}`}>{member.statut}</span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">{member.dernierPointage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
