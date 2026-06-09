import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Ajouter une résidence" };

export default function AjouterResidencePage() {
  return (
    <>
      <Breadcrumb pageName="Ajouter une résidence" />

      <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark dark:shadow-card">
        <h3 className="text-lg font-semibold text-dark dark:text-white">Nouvelle résidence</h3>
        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          <div className="space-y-4 text-sm text-gray-500 dark:text-dark-6">
            <div>
              <p className="font-medium text-dark dark:text-white">Nom</p>
              <p>Résidence Oasis</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Type</p>
              <p>Résidence meublée</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Ville</p>
              <p>Dakar</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Capacité</p>
              <p>28 chambres</p>
            </div>
          </div>
          <div className="space-y-4 text-sm text-gray-500 dark:text-dark-6">
            <div>
              <p className="font-medium text-dark dark:text-white">Géolocalisation</p>
              <p>14.6937° N, 17.4441° W</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Statut</p>
              <p className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">Actif</p>
            </div>
            <div>
              <p className="font-medium text-dark dark:text-white">Galerie</p>
              <p>5 photos liées</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button className="rounded-lg bg-gray-2 px-5 py-2 text-sm font-medium text-dark hover:bg-gray-3 dark:bg-dark-2 dark:text-white dark:hover:bg-dark-3">
            Annuler
          </button>
          <button className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-opacity-90">
            Enregistrer la résidence
          </button>
        </div>
      </div>
    </>
  );
}
