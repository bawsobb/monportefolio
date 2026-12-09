# Portfolio · Oumar Bamory Bengaly

Portfolio d'ingénieur réseaux, systèmes et sécurité, en ligne sur https://bengaly-secops.vercel.app.

## Stack

- **Next.js 15** (App Router), pages générées en statique
- **Tailwind CSS 4** et la typographie `@tailwindcss/typography`
- **MDX** (`next-mdx-remote`) pour les études de cas et les articles
- Bilingue : français à la racine (`/work`), anglais sous `/en` (`/en/work`)

## Structure

```
content/
  projects/   études de cas (un fichier .mdx par projet)
  blog/       articles
src/
  app/[lang]/ pages (accueil, parcours, projets, blog)
  components/ composants d'interface
  lib/
    dict.ts     tous les textes de l'interface, FR et EN
    site.ts     e-mail, liens, boutique
    content.ts  lecture des fichiers MDX
public/images/  avatar, couvertures, schémas
```

## Ajouter une étude de cas

Créer `content/projects/mon_projet.mdx` :

```mdx
---
title: "Titre en français"
titleEn: "English title"
publishedAt: "2026-12-01"
summary: "Résumé en une ou deux phrases."
summaryEn: "English summary."
image: "/images/projects/mon-projet.jpg"
tech: ["Wazuh", "Proxmox"]
category: "secops"   # secops | network | systems | dev
order: 9             # facultatif : position dans la liste
product: "nextcloud" # facultatif : encart boutique en fin de page
---

## Le défi
...
```

Pour une version anglaise complète, ajouter `mon_projet.en.mdx` à côté. Sans ce fichier, la page anglaise affiche le titre et le résumé anglais, puis le texte français avec une mention.

Règle pour tout contenu publié : aucun nom de serveur, aucune adresse IP, aucun nom de client ou de collègue.

## Développement

```bash
npm install
npm run dev
```

Variable facultative : `NEXT_PUBLIC_BASE_URL` (domaine utilisé pour le SEO et le sitemap).
