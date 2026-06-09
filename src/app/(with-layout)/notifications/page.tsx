import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Notifications" };

const notifications = [
  { type: "Réservation", canal: "Email", message: "Confirmation de réservation envoyée", statut: "Envoyée", date: "2025-06-08 08:25" },
  { type: "Paiement", canal: "SMS", message: "Reçu de paiement reçu", statut: "Envoyée", date: "2025-06-08 08:35" },
  { type: "Arrivée", canal: "WhatsApp", message: "Rappel d’arrivée programmé", statut: "Programmé", date: "2025-06-08 10:00" },
];

const STATUT_STYLE: Record<string, string> = {
  Envoyée: "bg-green-100 text-green-700",
  Programmé: "bg-blue-100 text-blue-700",
};

export default function NotificationsPage() {
  return (
    <>
      <Breadcrumb pageName="Notifications" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Canaux</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">SMS, WhatsApp, Email</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Notifications actives</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">3</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Rappels</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">1</p>
        </div>
      </div>

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F9FC] dark:bg-dark-2">
              <tr>
                {[
                  "Type",
                  "Canal",
                  "Message",
                  "Statut",
                  "Date",
                ].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-4 font-semibold text-dark dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-3">
              {notifications.map((item, index) => (
                <tr key={index} className="hover:bg-gray-2 dark:hover:bg-dark-2">
                  <td className="px-5 py-4 font-medium text-dark dark:text-white">{item.type}</td>
                  <td className="px-5 py-4 text-gray-500 dark:text-dark-6">{item.canal}</td>
                  <td className="px-5 py-4">{item.message}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUT_STYLE[item.statut] ?? ""}`}>{item.statut}</span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
