import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Stocks" };

const stockItems = [
  { produit: "Linge de maison", categorie: "Entretien", quantite: 120, seuil: 30, statut: "Suffisant" },
  { produit: "Gel hydroalcoolique", categorie: "Consommables", quantite: 45, seuil: 20, statut: "À reconstituer" },
  { produit: "Ampoules LED", categorie: "Équipement", quantite: 18, seuil: 15, statut: "Surveillance" },
  { produit: "Café", categorie: "Restaurant", quantite: 90, seuil: 25, statut: "Suffisant" },
];

const STATUT_STYLE: Record<string, string> = {
  Suffisant: "bg-green-100 text-green-700",
  "À reconstituer": "bg-yellow-100 text-yellow-700",
  Surveillance: "bg-orange-100 text-orange-700",
};

export default function StocksPage() {
  return (
    <>
      <Breadcrumb pageName="Stocks" />

      <div className="mb-6 rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm text-gray-500 dark:text-dark-6">Articles</p>
            <p className="mt-1 text-2xl font-bold text-dark dark:text-white">4</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-dark-6">Alertes de rupture</p>
            <p className="mt-1 text-2xl font-bold text-dark dark:text-white">1</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-dark-6">Valeur approximative</p>
            <p className="mt-1 text-2xl font-bold text-dark dark:text-white">420 000</p>
            <p className="text-xs text-gray-400">FCFA</p>
          </div>
        </div>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {[
                  "Produit",
                  "Catégorie",
                  "Quantité",
                  "Seuil",
                  "Statut",
                ].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {stockItems.map((item) => (
                <tr key={item.produit} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-dark dark:text-white">{item.produit}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{item.categorie}</td>
                  <td className="px-5 py-4">{item.quantite}</td>
                  <td className="px-5 py-4">{item.seuil}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUT_STYLE[item.statut] ?? ""}`}>{item.statut}</span>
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
