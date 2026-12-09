// Données communes aux deux langues. Pour changer d'adresse e-mail ou de lien,
// c'est ici, et nulle part ailleurs.

export const site = {
  name: "Oumar Bamory Bengaly",
  // Même adresse que sur les CV.
  email: "bawsobb@gmail.com",
  github: "https://github.com/bawsobb",
  linkedin: "https://www.linkedin.com/in/oumarbeng7",
  avatar: "/images/avatar.jpg",
  // Pour changer de domaine sans toucher au code : définir NEXT_PUBLIC_BASE_URL
  // dans les variables d'environnement Vercel, puis redéployer.
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || "https://www.bengaly.dev",
};

// Badges Cisco Networking Academy, vérifiables sur Credly.
export const credly = {
  profile: "https://www.credly.com/users/oumar-b-bengaly",
  badges: [
    { name: "CCNA: Enterprise Networking, Security, and Automation", date: "2024-03-21", image: "/images/badges/ccna-ensa.png", url: "https://www.credly.com/badges/e5d5c3c2-b99d-45b6-81a7-691a899269bf" },
    { name: "Network Security", date: "2024-08-19", image: "/images/badges/network-security.png", url: "https://www.credly.com/badges/7cefcad5-f021-4fc5-b787-9fb3d89f2d76" },
    { name: "Introduction to Cybersecurity", date: "2024-12-10", image: "/images/badges/intro-cybersecurity.png", url: "https://www.credly.com/badges/f5925ebb-cf11-4678-ab26-f562f40e21af" },
    { name: "Networking Basics", date: "2025-01-23", image: "/images/badges/networking-basics.png", url: "https://www.credly.com/badges/4ca3924f-b6d9-4717-9fb1-a9256300e030" },
  ],
};

export const shop = {
  url: "https://experit-mali.mychariow.shop",
  products: {
    mikrotik: {
      url: "https://experit-mali.mychariow.shop/prd_js488x",
      fr: {
        title: "Pack Expert : Haute Disponibilité & Sécurité MikroTik",
        text: "Le guide, le script de configuration et la checklist de maintenance de l'architecture Starlink + fibre décrite ici, prêts à déployer.",
        cta: "Voir le pack",
      },
      en: {
        title: "Expert Pack: MikroTik High Availability & Security",
        text: "The guide, configuration script and maintenance checklist for the Starlink + fiber architecture described here, ready to deploy.",
        cta: "See the pack",
      },
    },
    nextcloud: {
      url: "https://experit-mali.mychariow.shop/installation-nextcloud",
      fr: {
        title: "Installation & sécurisation de Nextcloud",
        text: "Votre propre cloud de fichiers, installé, sécurisé et documenté, sur votre serveur ou dans le cloud. Formation de l'équipe incluse.",
        cta: "Voir le service",
      },
      en: {
        title: "Nextcloud installation & hardening",
        text: "Your own file cloud, installed, secured and documented, on your server or in the cloud. Team training included.",
        cta: "See the service",
      },
    },
  },
} as const;

export type ShopProduct = keyof typeof shop.products;
