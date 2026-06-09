import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Portail de réservation" };

export default function PortailPage() {
  return (
    <>
      <Breadcrumb pageName="Portail de réservation" />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Disponibilités publiques</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">Oui</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Réservations en ligne</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">Activées</p>
        </div>
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <p className="text-sm text-gray-500 dark:text-dark-6">Paiement sécurisé</p>
          <p className="mt-1 text-2xl font-bold text-dark dark:text-white">Mobile Money</p>
        </div>
      </div>

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
        <h2 className="text-lg font-bold text-dark dark:text-white">Aperçu du portail</h2>
        <p className="mt-4 text-sm text-gray-500 dark:text-dark-6">
          Le portail de réservation affiche les logements disponibles, les tarifs multi-devises et les photos des établissements.
          Les clients peuvent réserver en ligne, choisir un mode de paiement Mobile Money et recevoir une confirmation instantanée.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-gray-2 p-4 dark:bg-dark-2">
            <p className="text-xs text-gray-500 dark:text-dark-6">Mode de paiement</p>
            <p className="mt-1 font-bold text-dark dark:text-white">Orange Money, MTN MoMo, Wave</p>
          </div>
          <div className="rounded-lg bg-gray-2 p-4 dark:bg-dark-2">
            <p className="text-xs text-gray-500 dark:text-dark-6">Galerie photos</p>
            <p className="mt-1 font-bold text-dark dark:text-white">6 images</p>
          </div>
        </div>
      </div>
    </>
  );
}
