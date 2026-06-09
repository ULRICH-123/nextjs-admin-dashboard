import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Nouvelle réservation" };

export default function NouvelleReservationPage() {
  return (
    <>
      <Breadcrumb pageName="Nouvelle réservation" />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <h3 className="text-lg font-semibold text-dark dark:text-white">Informations client</h3>
          <div className="mt-6 space-y-4 text-sm text-gray-500 dark:text-dark-6">
            <div>
              <p className="font-medium text-dark dark:text-white">Client</p>
              <p>Fatou Diallo</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Téléphone</p>
              <p>+221 77 89 01 23</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Email</p>
              <p>fatou.diallo@email.com</p>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <h3 className="text-lg font-semibold text-dark dark:text-white">Détails de la réservation</h3>
          <div className="mt-6 space-y-4 text-sm text-gray-500 dark:text-dark-6">
            <div>
              <p className="font-medium text-dark dark:text-white">Logement</p>
              <p>Appart T2 — Central</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Arrivée</p>
              <p>2025-06-12</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Départ</p>
              <p>2025-06-18</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Nuits</p>
              <p>6</p>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
          <h3 className="text-lg font-semibold text-dark dark:text-white">Paiement</h3>
          <div className="mt-6 space-y-4 text-sm text-gray-500 dark:text-dark-6">
            <div>
              <p className="font-medium text-dark dark:text-white">Méthode</p>
              <p>Orange Money</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Montant</p>
              <p>280 000 FCFA</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Statut</p>
              <p className="inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">Partiel</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
        <h3 className="text-lg font-semibold text-dark dark:text-white">Résumé de la réservation</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-gray-2 p-4 dark:bg-dark-2">
            <p className="text-xs text-gray-500 dark:text-dark-6">Type de séjour</p>
            <p className="mt-1 text-lg font-bold text-dark dark:text-white">Court séjour</p>
          </div>
          <div className="rounded-lg bg-gray-2 p-4 dark:bg-dark-2">
            <p className="text-xs text-gray-500 dark:text-dark-6">Nombre de personnes</p>
            <p className="mt-1 text-lg font-bold text-dark dark:text-white">2 adultes</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <button className="rounded-lg bg-gray-2 px-5 py-2 text-sm font-medium text-dark hover:bg-gray-3 dark:bg-dark-2 dark:text-white dark:hover:bg-dark-3">
            Annuler
          </button>
          <button className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-opacity-90">
            Enregistrer la réservation
          </button>
        </div>
      </div>
    </>
  );
}
