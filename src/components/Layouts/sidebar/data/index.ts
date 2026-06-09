import * as Icons from "../icons";

export const NAV_DATA = [
  {
    label: "TABLEAU DE BORD",
    items: [
      {
        title: "Vue d'ensemble",
        icon: Icons.HomeIcon,
        items: [
          {
            title: "Dashboard",
            url: "/",
          },
        ],
      },
      {
        title: "Calendrier",
        url: "/calendar",
        icon: Icons.Calendar,
        items: [],
      },
    ],
  },
  {
    label: "GESTION",
    items: [
      {
        title: "Résidences",
        icon: Icons.FourCircle,
        items: [
          {
            title: "Toutes les résidences",
            url: "/residences",
          },
          {
            title: "Ajouter une résidence",
            url: "/residences/ajouter",
          },
        ],
      },
      {
        title: "Chambres & Logements",
        icon: Icons.Table,
        items: [
          {
            title: "Liste des logements",
            url: "/logements",
          },
        ],
      },
      {
        title: "Réservations",
        icon: Icons.Table,
        items: [
          {
            title: "Toutes les réservations",
            url: "/reservations",
          },
          {
            title: "Nouvelle réservation",
            url: "/reservations/nouvelle",
          },
        ],
      },
      {
        title: "Clients",
        icon: Icons.User,
        items: [
          {
            title: "Liste des clients",
            url: "/clients",
          },
        ],
      },
      {
        title: "Paiements",
        icon: Icons.PieChart,
        items: [
          {
            title: "Suivi des paiements",
            url: "/paiements",
          },
          {
            title: "Factures",
            url: "/tables",
          },
        ],
      },
      {
        title: "Finances",
        icon: Icons.Authentication,
        items: [
          {
            title: "Gestion financière",
            url: "/finances",
          },
        ],
      },
    ],
  },
  {
    label: "OPÉRATIONS",
    items: [
      {
        title: "Check-in / Check-out",
        icon: Icons.Calendar,
        items: [
          {
            title: "Check-in",
            url: "/check-in",
          },
          {
            title: "Check-out",
            url: "/check-out",
          },
        ],
      },
      {
        title: "Cautions",
        icon: Icons.Alphabet,
        items: [
          {
            title: "Gestion des cautions",
            url: "/cautions",
          },
        ],
      },
      {
        title: "Personnel",
        icon: Icons.User,
        items: [
          {
            title: "Gestion du personnel",
            url: "/personnel",
          },
        ],
      },
      {
        title: "Housekeeping",
        icon: Icons.FourCircle,
        items: [
          {
            title: "Housekeeping",
            url: "/housekeeping",
          },
        ],
      },
      {
        title: "Maintenance",
        icon: Icons.PieChart,
        items: [
          {
            title: "Maintenance",
            url: "/maintenance",
          },
        ],
      },
      {
        title: "Stocks",
        icon: Icons.Table,
        items: [
          {
            title: "Gestion des stocks",
            url: "/stocks",
          },
        ],
      },
      {
        title: "Restaurant",
        icon: Icons.PieChart,
        items: [
          {
            title: "Restaurant & Bar",
            url: "/restaurant",
          },
        ],
      },
      {
        title: "Salles & événements",
        icon: Icons.PieChart,
        items: [
          {
            title: "Salles & événements",
            url: "/evenements",
          },
        ],
      },
      {
        title: "Portail",
        icon: Icons.HomeIcon,
        items: [
          {
            title: "Portail de réservation",
            url: "/portail",
          },
        ],
      },
      {
        title: "Notifications",
        icon: Icons.Calendar,
        items: [
          {
            title: "Notifications",
            url: "/notifications",
          },
        ],
      },
    ],
  },
  {
    label: "ANALYSE",
    items: [
      {
        title: "Rapports",
        icon: Icons.PieChart,
        items: [
          {
            title: "Rapports",
            url: "/rapports",
          },
        ],
      },
      {
        title: "Administration",
        icon: Icons.User,
        items: [
          {
            title: "Administration",
            url: "/administration",
          },
        ],
      },
      {
        title: "IA Premium",
        icon: Icons.Authentication,
        items: [
          {
            title: "Intelligence Artificielle",
            url: "/intelligence-artificielle",
          },
        ],
      },
    ],
  },
];
