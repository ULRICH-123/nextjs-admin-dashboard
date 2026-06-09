import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Restaurant & Bar" };

const menuItems = [
  { plat: "Poulet yassa", categorie: "Plat principal", prix: 5_500, statut: "Disponible" },
  { plat: "Salade niçoise", categorie: "Entrée", prix: 3_200, statut: "Disponible" },
  { plat: "Jus de gingembre", categorie: "Boisson", prix: 1_200, statut: "Épuisé" },
];

const commandes = [
  { id: "CMD-001", client: "Amara Konaté", chambre: "Suite 3B", total: 8_700, statut: "Livrée" },
  { id: "CMD-002", client: "Fatou Diallo", chambre: "Appart T2", total: 4_400, statut: "En cours" },
];

const STATUS_STYLE: Record<string, string> = {
  Disponible: "bg-green-100 text-green-700",
  Épuisé: "bg-red-100 text-red-700",
  Livrée: "bg-blue-100 text-blue-700",
  "En cours": "bg-yellow-100 text-yellow-700",
};

export default function RestaurantPage() {
  return (
    <>
      <Breadcrumb pageName="Restaurant & Bar" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Articles de menu</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Commandes actives</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">2</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Chambres servies</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">2</p>
        </div>
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <h2 className="text-lg font-bold text-dark dark:text-white">Menu</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F7F9FC] dark:bg-dark-2">
                <tr>
                  {['Plat', 'Catégorie', 'Prix', 'Statut'].map((h) => (
                    <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stroke dark:divide-dark-3">
                {menuItems.map((item) => (
                  <tr key={item.plat} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                    <td className="px-5 py-4 font-medium text-dark dark:text-white">{item.plat}</td>
                    <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{item.categorie}</td>
                    <td className="px-5 py-4 whitespace-nowrap">{item.prix.toLocaleString('fr-FR')}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLE[item.statut] ?? ''}`}>{item.statut}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <h2 className="text-lg font-bold text-dark dark:text-white">Commandes récentes</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F7F9FC] dark:bg-dark-2">
                <tr>
                  {['Réf.', 'Client', 'Chambre', 'Total', 'Statut'].map((h) => (
                    <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stroke dark:divide-dark-3">
                {commandes.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                    <td className="px-5 py-4 font-medium text-primary">{order.id}</td>
                    <td className="px-5 py-4 text-dark dark:text-white">{order.client}</td>
                    <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{order.chambre}</td>
                    <td className="px-5 py-4 font-medium text-dark dark:text-white whitespace-nowrap">{order.total.toLocaleString('fr-FR')}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLE[order.statut] ?? ''}`}>{order.statut}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
