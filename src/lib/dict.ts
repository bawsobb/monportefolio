import type { Lang } from "./i18n";

// Tous les textes de l'interface, en français et en anglais.
// Règle de rédaction : des faits vérifiables, pas d'adjectifs (« expert », « 100 % »…).

const fr = {
  meta: {
    title: "Oumar Bamory Bengaly · Ingénieur réseaux, systèmes & sécurité",
    description:
      "Administrateur systèmes et réseaux à Bamako : SOC Wazuh multi-tenant, triage des alertes par IA locale, SD-WAN MikroTik, Proxmox, Nextcloud. Disponible en télétravail.",
  },
  nav: { home: "Accueil", about: "Parcours", work: "Projets", blog: "Blog", contact: "Contact", menu: "Menu", close: "Fermer" },
  role: "Ingénieur réseaux, systèmes & sécurité",
  status: ["Remote-ready", "Disponible en télétravail"],
  location: "Bamako, Mali · GMT+0",
  home: {
    titleLead: "Réseaux, systèmes",
    titleAccent: "et sécurité, en production.",
    lead:
      "J'administre les réseaux, les serveurs et la sécurité de Sini-Tech et de quatre infrastructures clientes. Mon dernier chantier : un triage des alertes Wazuh par une IA locale, qui ramène en moyenne 645 alertes graves par jour à 19 fiches lisibles, sans perdre une seule alerte.",
    ctaFeatured: "Voir le triage IA",
    ctaWork: "Tous les projets",
    ctaContact: "Me contacter",
    terminal: [
      { k: "wazuh", t: "≈ 48 500 alertes / jour, dont 645 graves" },
      { k: "group", t: "un cas par règle · source · jour" },
      { k: "ollama", t: "fiche en français, 2 min 14 s (médiane)" },
      { k: "guard", t: "priorité fixée par le script, pas par l'IA" },
      { k: "guard", t: "2 / 2 tests d'injection détectés" },
      { k: "out", t: "≈ 19 fiches / jour · délai médian 9 min" },
    ],
    stats: [
      { value: "19", label: "fiches de triage par jour en moyenne, pour 645 alertes graves en moyenne : 100 % traitées" },
      { value: "5", label: "infrastructures sous SOC Wazuh : Sini-Tech et 4 clients" },
      { value: "10", label: "employés sur Nextcloud et OnlyOffice en production" },
    ],
    statsCases: "études de cas documentées",
    featured: {
      eyebrow: "Projet phare",
      points: [
        "Le script fixe la priorité, pas l'IA",
        "Jamais de verdict « faux positif »",
        "Une consigne cachée dans une alerte force la revue humaine",
        "Aucune donnée client ne sort du réseau",
      ],
      cta: "Lire l'étude de cas",
    },
    pillars: { eyebrow: "Compétences", title: "Cinq piliers techniques" },
    projects: { eyebrow: "Projets", title: "Études de cas", all: "Tous les projets" },
    career: { eyebrow: "Parcours", title: "Expérience", all: "Parcours complet" },
    blog: { eyebrow: "Blog", title: "Dernier article", all: "Tous les articles" },
    contact: {
      title: "Un projet d'infrastructure ou de sécurité ?",
      text: "Audit, supervision, SOC, refonte réseau, cloud collaboratif : décrivez votre contexte et je reviens vers vous.",
      email: "M'écrire",
      shop: "Boutique",
    },
  },
  pillars: [
    {
      icon: "shield",
      title: "Sécurité & SecOps",
      text: "SOC Wazuh multi-tenant couvrant Sini-Tech et 4 infrastructures clientes. Triage des alertes par un modèle d'IA local.",
      badges: ["Wazuh", "Suricata", "Bitdefender GravityZone", "NIST"],
    },
    {
      icon: "network",
      title: "Réseaux",
      text: "SD-WAN fibre + Starlink avec basculement automatique, accès distant WireGuard et segmentation par VLAN sur MikroTik.",
      badges: ["MikroTik", "RouterOS v7", "WireGuard", "CCNA (Networking Academy)"],
    },
    {
      icon: "server",
      title: "Systèmes & cloud",
      text: "Proxmox sur HPE ProLiant, Nextcloud et OnlyOffice en production, Microsoft 365 et Entra ID, sauvegardes avec tests de restauration.",
      badges: ["Proxmox", "Nextcloud", "OnlyOffice", "Microsoft 365", "Linux"],
    },
    {
      icon: "pulse",
      title: "Supervision & ITSM",
      text: "Supervision Zabbix, GLPI multi-entités durci et inventaire du parc, déploiement logiciel automatisé avec OPSI.",
      badges: ["Zabbix", "GLPI", "OPSI", "SNMP v3"],
    },
    {
      icon: "code",
      title: "Développement & automatisation",
      text: "Scripts Python sur API REST, applications web métier, conteneurs Docker et modèles d'IA exécutés en local.",
      badges: ["Python", "API REST", "HTML/CSS/JS", "MySQL", "Docker", "Ollama"],
    },
  ],
  about: {
    title: "Parcours",
    description: "Expérience, formation et compétences d'Oumar Bamory Bengaly, administrateur systèmes et réseaux à Bamako.",
    facts: { location: "Localisation", languages: "Langues", languagesValue: "Français, anglais", work: "Mode de travail", workValue: "Remote-ready · disponible en télétravail" },
    sections: { intro: "Présentation", experience: "Expérience", education: "Formation & certifications", skills: "Compétences" },
    badges: { title: "Badges Cisco Networking Academy", verify: "Vérifier sur Credly", profile: "Voir le profil Credly" },
    intro: [
      "Basé à Bamako (GMT+0), j'administre les systèmes, les réseaux et la sécurité de Sini-Tech et de ses clients.",
      "Titulaire d'un Master en ingénierie réseaux, systèmes et télécommunications et formé au CCNA à la Cisco Networking Academy, je travaille sur la cybersécurité, l'administration réseau et l'infrastructure.",
      "J'exploite un SOC Wazuh mutualisé qui couvre Sini-Tech et 4 infrastructures clientes. Depuis novembre 2026, un modèle d'IA local trie ses alertes et rédige des fiches en français pour la revue humaine.",
      "Je travaille sur Windows et Linux, Proxmox et VMware, Microsoft 365, et je documente ce que je déploie (Markdown, wiki, base de connaissances GLPI).",
      "Mon laboratoire est alimenté à l'énergie solaire, avec connexion Starlink.",
    ],
    experiences: [
      {
        company: "Sini-Tech",
        period: "Août 2025 – aujourd'hui",
        role: "Administrateur systèmes et réseaux",
        lead: "D'abord détaché chez le client Technisol-Mali, je gère aujourd'hui les projets informatiques de Sini-Tech et de tous ses clients.",
        items: [
          "Triage des alertes Wazuh par un modèle d'IA local : 14 183 alertes graves traitées en 22 jours (100 %), regroupées en 421 fiches, soit environ 19 par jour. En exploitation depuis novembre 2026.",
          "SOC Wazuh et supervision Zabbix pour Sini-Tech et 4 infrastructures clientes.",
          "Nextcloud et OnlyOffice en production pour les 10 employés : fichiers, Talk, Mail, Agenda.",
          "GLPI multi-entités mis à jour, durci et personnalisé par API REST (Python).",
          "SD-WAN fibre + Starlink avec basculement automatique ; accès distant par VPN WireGuard.",
          "Application de suivi des réunions et des objectifs, reliée à Nextcloud.",
          "Plateforme Traccar en exploitation pour le suivi GPS d'une quarantaine de motos-taxis de clients.",
          "Serveurs Proxmox sur HPE ProLiant ; déploiement logiciel automatisé avec OPSI.",
          "Sauvegardes (NAS, Microsoft 365) avec tests de restauration.",
          "Sécurité des postes et du réseau : Bitdefender GravityZone, Suricata, MikroTik.",
          "Administration Microsoft 365 : SharePoint, Entra ID, Exchange Online.",
          "Politiques de sécurité réseau, audits techniques, procédures de remédiation et documentation (ITIL, NIST, ISO 27001).",
        ],
      },
      {
        company: "Agence nationale de télésanté et d'informatique médicale (ANTIM)",
        period: "Octobre 2024 – août 2025",
        role: "Stage · réseaux et systèmes",
        items: [
          "Audit et sécurisation des données de santé, dans le cadre NIST.",
          "Surveillance et durcissement d'infrastructures de télémédecine.",
          "Base de données de la flotte mobile des agents de santé, sur tout le territoire national.",
          "Mise en place d'un serveur VoIP (Asterisk).",
          "Participation aux projets de cybersécurité et d'amélioration des infrastructures.",
        ],
      },
      {
        company: "Technologie House",
        period: "Septembre – novembre 2023",
        role: "CDD",
        items: [] as string[],
      },
    ],
    education: [
      { name: "SupManagement Mali", text: "Master en ingénierie réseaux, systèmes et télécommunications" },
      { name: "SupManagement Maroc", text: "Licence en ingénierie réseaux, systèmes et télécommunications" },
    ],
  },
  work: {
    title: "Projets",
    description: "Études de cas : SOC Wazuh, triage des alertes par IA locale, SD-WAN MikroTik, Nextcloud, GLPI, Zabbix, développement web.",
    intro: "Ce que j'ai déployé, pourquoi, et ce que j'en ai appris. Noms de serveurs, adresses IP et noms de clients sont retirés.",
    all: "Tous",
    categories: { secops: "Sécurité", network: "Réseaux", systems: "Systèmes & cloud", dev: "Développement" },
    read: "Lire l'étude de cas",
    back: "Tous les projets",
    stack: "Technologies",
    more: "Autres projets",
    toc: "Sur cette page",
  },
  blog: {
    title: "Blog",
    description: "Retours d'expérience techniques : réseau, sécurité, supervision et infrastructures auto-hébergées.",
    intro: "Retours d'expérience techniques, avec les commandes et les pièges rencontrés.",
    read: "Lire l'article",
    back: "Tous les articles",
    empty: "Aucun article pour le moment.",
  },
  fallback: "Cette page n'existe qu'en français pour le moment.",
  cta: {
    product: "Pour aller plus loin",
    question: "Une question ?",
    eyebrow: "Besoin similaire ?",
    title: "Mettons cela en place chez vous",
    text: "Audit, déploiement ou accompagnement : décrivez votre contexte et je reviens vers vous.",
    contact: "Me contacter",
    shop: "Voir la boutique",
  },
  footer: { rights: "Tous droits réservés.", source: "Code source", shop: "Boutique" },
  notFound: { title: "Page introuvable", text: "Cette page n'existe pas ou a été déplacée.", back: "Retour à l'accueil" },
};

type Dict = typeof fr;

const en: Dict = {
  meta: {
    title: "Oumar Bamory Bengaly · Network, Systems & Security Engineer",
    description:
      "Systems and network administrator in Bamako: multi-tenant Wazuh SOC, local-AI alert triage, MikroTik SD-WAN, Proxmox, Nextcloud. Available for remote work.",
  },
  nav: { home: "Home", about: "Background", work: "Projects", blog: "Blog", contact: "Contact", menu: "Menu", close: "Close" },
  role: "Network, Systems & Security Engineer",
  status: ["Remote-ready", "Open to remote work"],
  location: "Bamako, Mali · GMT+0",
  home: {
    titleLead: "Networks, systems",
    titleAccent: "and security, in production.",
    lead:
      "I run the networks, servers and security of Sini-Tech and four client infrastructures. Latest project: Wazuh alert triage by a local AI model, turning an average of 645 high-severity alerts a day into 19 readable case files, without losing a single alert.",
    ctaFeatured: "See the AI triage",
    ctaWork: "All projects",
    ctaContact: "Contact me",
    terminal: [
      { k: "wazuh", t: "≈ 48,500 alerts / day, 645 high-severity" },
      { k: "group", t: "one case per rule · source · day" },
      { k: "ollama", t: "case file in 2 min 14 s (median)" },
      { k: "guard", t: "priority set by the script, not the AI" },
      { k: "guard", t: "2 / 2 injection tests detected" },
      { k: "out", t: "≈ 19 case files / day · median delay 9 min" },
    ],
    stats: [
      { value: "19", label: "triage case files a day on average, for 645 high-severity alerts on average: 100% processed" },
      { value: "5", label: "infrastructures under the Wazuh SOC: Sini-Tech and 4 clients" },
      { value: "10", label: "employees on Nextcloud and OnlyOffice in production" },
    ],
    statsCases: "documented case studies",
    featured: {
      eyebrow: "Featured project",
      points: [
        "The script sets the priority, not the AI",
        "Never a “false positive” verdict",
        "A hidden instruction inside an alert forces human review",
        "No client data leaves the network",
      ],
      cta: "Read the case study",
    },
    pillars: { eyebrow: "Skills", title: "Five technical pillars" },
    projects: { eyebrow: "Projects", title: "Case studies", all: "All projects" },
    career: { eyebrow: "Background", title: "Experience", all: "Full background" },
    blog: { eyebrow: "Blog", title: "Latest article", all: "All articles" },
    contact: {
      title: "An infrastructure or security project?",
      text: "Audit, monitoring, SOC, network redesign, collaborative cloud: describe your context and I'll get back to you.",
      email: "Email me",
      shop: "Shop",
    },
  },
  pillars: [
    {
      icon: "shield",
      title: "Security & SecOps",
      text: "Multi-tenant Wazuh SOC covering Sini-Tech and 4 client infrastructures. Alert triage by a local AI model.",
      badges: ["Wazuh", "Suricata", "Bitdefender GravityZone", "NIST"],
    },
    {
      icon: "network",
      title: "Networking",
      text: "Fiber + Starlink SD-WAN with automatic failover, WireGuard remote access and VLAN segmentation on MikroTik.",
      badges: ["MikroTik", "RouterOS v7", "WireGuard", "CCNA (Networking Academy)"],
    },
    {
      icon: "server",
      title: "Systems & cloud",
      text: "Proxmox on HPE ProLiant, Nextcloud and OnlyOffice in production, Microsoft 365 and Entra ID, backups with restore tests.",
      badges: ["Proxmox", "Nextcloud", "OnlyOffice", "Microsoft 365", "Linux"],
    },
    {
      icon: "pulse",
      title: "Monitoring & ITSM",
      text: "Zabbix monitoring, hardened multi-entity GLPI and asset inventory, automated software deployment with OPSI.",
      badges: ["Zabbix", "GLPI", "OPSI", "SNMP v3"],
    },
    {
      icon: "code",
      title: "Development & automation",
      text: "Python scripts against REST APIs, business web applications, Docker containers and locally run AI models.",
      badges: ["Python", "REST API", "HTML/CSS/JS", "MySQL", "Docker", "Ollama"],
    },
  ],
  about: {
    title: "Background",
    description: "Experience, education and skills of Oumar Bamory Bengaly, systems and network administrator in Bamako.",
    facts: { location: "Location", languages: "Languages", languagesValue: "French, English", work: "Work mode", workValue: "Remote-ready · open to remote work" },
    sections: { intro: "About", experience: "Experience", education: "Education & certifications", skills: "Skills" },
    badges: { title: "Cisco Networking Academy badges", verify: "Verify on Credly", profile: "View Credly profile" },
    intro: [
      "Based in Bamako (GMT+0), I run the systems, networks and security of Sini-Tech and its clients.",
      "I hold a Master's degree in network, systems and telecommunications engineering and completed the CCNA courses at the Cisco Networking Academy. I work on cybersecurity, network administration and infrastructure.",
      "I operate a shared Wazuh SOC covering Sini-Tech and 4 client infrastructures. Since November 2026, a local AI model triages its alerts and writes case files in French for human review.",
      "I work with Windows and Linux, Proxmox and VMware, Microsoft 365, and I document what I deploy (Markdown, wiki, GLPI knowledge base).",
      "My lab runs on solar power, with a Starlink connection.",
    ],
    experiences: [
      {
        company: "Sini-Tech",
        period: "August 2025 – present",
        role: "Systems and network administrator",
        lead: "First seconded to the client Technisol-Mali, I now manage the IT projects of Sini-Tech and all of its clients.",
        items: [
          "Wazuh alert triage by a local AI model: 14,183 high-severity alerts processed over 22 days (100%), grouped into 421 case files, about 19 a day. In production since November 2026.",
          "Wazuh SOC and Zabbix monitoring for Sini-Tech and 4 client infrastructures.",
          "Nextcloud and OnlyOffice in production for the 10 employees: files, Talk, Mail, Calendar.",
          "Multi-entity GLPI updated, hardened and customized through its REST API (Python).",
          "Fiber + Starlink SD-WAN with automatic failover; remote access over WireGuard VPN.",
          "Meeting and objectives tracking application, connected to Nextcloud.",
          "Traccar platform in production for GPS tracking of about forty client motorcycle taxis.",
          "Proxmox servers on HPE ProLiant; automated software deployment with OPSI.",
          "Backups (NAS, Microsoft 365) with restore tests.",
          "Endpoint and network security: Bitdefender GravityZone, Suricata, MikroTik.",
          "Microsoft 365 administration: SharePoint, Entra ID, Exchange Online.",
          "Network security policies, technical audits, remediation procedures and documentation (ITIL, NIST, ISO 27001).",
        ],
      },
      {
        company: "National Agency for Telehealth and Medical Informatics (ANTIM)",
        period: "October 2024 – August 2025",
        role: "Internship · networks and systems",
        items: [
          "Audit and protection of health data, within the NIST framework.",
          "Monitoring and hardening of telemedicine infrastructure.",
          "Database for the mobile fleet of health workers across the country.",
          "VoIP server deployment (Asterisk).",
          "Contribution to cybersecurity and infrastructure improvement projects.",
        ],
      },
      {
        company: "Technologie House",
        period: "September – November 2023",
        role: "Fixed-term contract",
        items: [],
      },
    ],
    education: [
      { name: "SupManagement Mali", text: "Master's in network, systems and telecommunications engineering" },
      { name: "SupManagement Morocco", text: "Bachelor's in network, systems and telecommunications engineering" },
    ],
  },
  work: {
    title: "Projects",
    description: "Case studies: Wazuh SOC, local-AI alert triage, MikroTik SD-WAN, Nextcloud, GLPI, Zabbix, web development.",
    intro: "What I deployed, why, and what I learned. Server names, IP addresses and client names are removed.",
    all: "All",
    categories: { secops: "Security", network: "Networking", systems: "Systems & cloud", dev: "Development" },
    read: "Read the case study",
    back: "All projects",
    stack: "Stack",
    more: "More projects",
    toc: "On this page",
  },
  blog: {
    title: "Blog",
    description: "Technical write-ups: networking, security, monitoring and self-hosted infrastructure.",
    intro: "Technical write-ups, with the commands and the pitfalls I ran into.",
    read: "Read the article",
    back: "All articles",
    empty: "No articles yet.",
  },
  fallback: "This page is only available in French for now.",
  cta: {
    product: "Go further",
    question: "A question?",
    eyebrow: "Similar need?",
    title: "Let's set this up for you",
    text: "Audit, deployment or support: describe your context and I'll get back to you.",
    contact: "Contact me",
    shop: "Visit the shop",
  },
  footer: { rights: "All rights reserved.", source: "Source code", shop: "Shop" },
  notFound: { title: "Page not found", text: "This page does not exist or has moved.", back: "Back to home" },
};

const dicts: Record<Lang, Dict> = { fr, en };

export function getDict(lang: Lang): Dict {
  return dicts[lang];
}

export type { Dict };
