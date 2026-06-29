# Acoplast Version 2 — Site vitrine

Site vitrine de prospection pour **Acoplast Version 2**, spécialiste en enseignes et communication visuelle à Arles (13).  
Stack : **Next.js 14 App Router · TypeScript · Tailwind CSS · Framer Motion**

---

## Stack & dépendances clés

| Outil | Version | Usage |
|---|---|---|
| Next.js | 14.2.5 | App Router, SSG, next/image, next/font |
| React | 18 | |
| TypeScript | 5 | strict mode |
| Tailwind CSS | 3.4 | utilitaires + tokens couleur |
| Framer Motion | 11 | animations scroll, hover, typewriter |

---

## Tokens couleur

Définis en CSS custom properties (RGB triplets) dans `app/globals.css`, consommés dans `tailwind.config.ts`.  
Support des modificateurs d'opacité (`bg-rose-vif/30`, `text-vert-olive/60`…).

| Nom Tailwind | Hex | Usage |
|---|---|---|
| `rose-vif` | `#E8197D` | Accent principal — boutons, hovers, titres, CTA |
| `vert-olive` | `#96A820` | Accent secondaire — badges SCOP, highlights |
| `anthracite` | `#1C1C1C` | Fond sombre — Hero, Gallery, Footer, cards Why |
| `blanc-casse` | `#F9F9F7` | Fond clair — Services, WhyUs, Contact |

---

## Typographie

- **Titres** : `font-barlow` — Barlow Condensed (700, 900) chargé via `next/font/google`
- **Corps** : `font-inter` — Inter (400, 600, 900) chargé via `next/font/google`
- Variables CSS : `--font-barlow`, `--font-inter` (injectées sur `<html>`)

---

## Structure des fichiers

```
app/
  globals.css       ← tokens couleur, reset
  layout.tsx        ← metadata SEO, JSON-LD, polices
  page.tsx          ← assemblage des sections
  sitemap.ts        ← /sitemap.xml
  robots.ts         ← /robots.txt

components/
  Hero.tsx          ← 'use client' — plein écran, typewriter, parallax scroll
  ServiceGrid.tsx   ← Server Component — grille 4 catégories × 3 services
  ServiceCard.tsx   ← 'use client' — carte service avec hover Framer Motion
  Gallery.tsx       ← 'use client' — masonry CSS columns, filtres, lightbox
  WhyUs.tsx         ← 'use client' — 4 arguments + client de référence
  ContactForm.tsx   ← 'use client' — formulaire, coordonnées, map iframe
  Footer.tsx        ← Server Component — logo, nav, contact, mentions

public/
  logo.jpg          ← Logo Acoplast Version 2 (original)
```

---

## Conventions de nommage

- Composants : **PascalCase** (`ServiceCard.tsx`)
- Fichiers de route Next.js : **kebab-case** (ex: `app/mentions-legales/page.tsx`)
- Classes Tailwind : écriture utilitaire standard, jamais de `@apply` sauf exception
- Props : interfaces TypeScript explicites dans le même fichier que le composant
- `'use client'` : uniquement si le composant utilise hooks React ou Framer Motion interactif

---

## Images

Toutes les images placeholder proviennent d'**Unsplash** (libres de droits pour usage illustratif).  
Chaque image est marquée d'un commentaire `// TODO: remplacer par photo réelle client`.

Les domaines Unsplash sont autorisés dans `next.config.ts` via `remotePatterns`.  
Formats optimisés : AVIF puis WebP (`formats: ['image/avif', 'image/webp']`).

---

## SEO

- `app/layout.tsx` : `metadata` Next.js (title, description, OG, Twitter Card)
- JSON-LD `LocalBusiness` + `WebSite` injecté en `<script type="application/ld+json">`
- `app/sitemap.ts` → `/sitemap.xml`
- `app/robots.ts` → `/robots.txt`
- URL canonique : **`https://acoplast-version2.fr`** (à adapter au vrai domaine)

---

## Déploiement Vercel

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de production
```

Variables d'environnement à créer sur Vercel :
- Aucune requise pour le MVP
- Ajouter `FORMSPREE_ENDPOINT` ou similaire si on connecte le formulaire

Paramètre Vercel recommandé : `Framework Preset = Next.js`, branche `main`.

---

## TODO client

- [ ] Remplacer toutes les images Unsplash par des photos réelles (réalisations client)
- [ ] Générer une vraie image OG (`public/og-image.jpg` — 1200×630 px)
- [ ] Connecter le formulaire de contact (Formspree, Resend, ou API Route)
- [ ] Vérifier / corriger l'URL d'embed Google Maps dans `ContactForm.tsx`
- [ ] Renseigner le vrai domaine partout où `acoplast-version2.fr` est mentionné
- [ ] Ajouter Google Analytics / Plausible si souhaité
- [ ] Rédiger les pages Mentions légales et Politique de confidentialité
