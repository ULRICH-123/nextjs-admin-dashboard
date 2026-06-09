import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Administration" };

const utilisateurs = [
  { nom: "Admin principal", role: "Administrateur", statut: "Actif" },
  { nom: "Receveur", role: "Personnel", statut: "Actif" },
  { nom: "Manager", role: "Manager", statut: "Actif" },
];

const permissions = [
  { fonctionnalite: "Réservations", acces: "Lecture / Écriture" },
  { fonctionnalite: "Finance", acces: "Lecture" },
  { fonctionnalite: "Personnel", acces: "Lecture / Écriture" },
];

export default function AdministrationPage() {
  return (
    <>
      <Breadcrumb pageName="Administration" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Utilisateurs</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Rôles définis</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Journal des actions</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">Activé</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card overflow-x-auto">
          <h2 className="text-lg font-bold text-dark dark:text-white">Utilisateurs</h2>
          <table className="mt-4 w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {['Nom', 'Rôle', 'Statut'].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {utilisateurs.map((user) => (
                <tr key={user.nom} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 text-dark dark:text-white">{user.nom}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{user.role}</td>
                  <td className="px-5 py-4 text-dark dark:text-white">{user.statut}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card overflow-x-auto">
          <h2 className="text-lg font-bold text-dark dark:text-white">Permissions</h2>
          <table className="mt-4 w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {['Fonctionnalité', 'Accès'].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {permissions.map((item) => (
                <tr key={item.fonctionnalite} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 text-dark dark:text-white">{item.fonctionnalite}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{item.acces}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
