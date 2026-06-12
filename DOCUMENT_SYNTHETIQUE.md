# Document Synthétique — Aqua Pour Tous MVP

## 1. Résumé des choix créatifs (1 page)

### Vision créative
**Aqua Pour Tous** est une ONG fictive d'accès à l'eau potable qui traduit l'urgence humanitaire en un récit visuel chaleureux et optimiste. Le design s'inspire de l'approche narrative de charity: water — mise en avant d'histoires de terrain, transparence financière, parcours de donation simplifié — tout en créant une identité visuelle entièrement originale.

### Direction artistique
**Le contraste comme moteur émotionnel.** Le design alterne entre des sections sombres immersives (hero, transparence) et des sections claires chaleureuses (sable/beige), créant un rythme visuel qui guide l'œil et maintenir l'engagement. Le jaune-or (#FFCC00) sert de fil conducteur à travers toutes les sections, unifiant l'expérience autour d'un symbole d'optimisme et d'action.

### Choix typographiques
- **Poppins 900** en uppercase pour les titres : impact immédiat, modernité, force
- **Inter** pour le corps : lisibilité optimale, neutralité bienveillante
- Cette combinaison crée une hiérarchie claire entre message (titres) et lecture (corps)

### Palette chromatique
| Couleur | Émotion communiquée |
|---------|---------------------|
| Jaune-or #FFCC00 | Optimisme, action, espoir — la couleur du changement |
| Sable #F5F0E6 | Chaleur humanitaire, terre, authenticité |
| Noir #0A0A0A | Gravité du sujet, transparence, confiance |
| Bleu eau #00A4C6 | Fraîcheur, pureté, thématique eau |

### Approche narrative
Chaque page raconte une partie de l'histoire :
- **Accueil** → L'émotion (hero immersif + widget de don)
- **Notre Impact** → La preuve (chiffres, carte, rapports terrain)
- **Campagnes** → La communauté (histoires de donateurs, actions possibles)
- **À Propos** → La confiance (transparence 100%, équipe, partenaires)
- **Faire un Don** → La conversion (funnel optimisé 4 étapes)

### Innovation UX
- **Widget de don glass-morphism** flottant sur le hero : conversion dès la première seconde
- **Calculateur d'impact interactif** : le donateur voit immédiatement l'effet de son geste
- **Funnel 4 étapes** : fréquence → montant → infos → confirmation, avec barre de progression
- **Animations fluides** : Framer Motion pour des transitions naturelles qui respectent `prefers-reduced-motion`

---

## 2. Structure des composants (liste concise + props principaux)

### Architecture globale
```
App.tsx (HashRouter)
└── Layout.tsx
    ├── Navbar.tsx (sticky, responsive)
    ├── <Page Component />
    │   └── [Sections spécifiques à la page]
    └── Footer.tsx
```

### Composants partagés

| Composant | Props | Description |
|-----------|-------|-------------|
| **Navbar** | — | Sticky, transparent→blur, mobile hamburger, CTA don |
| **Footer** | — | 4 colonnes, display text, social icons, copyright |
| **Layout** | `children: ReactNode` | Wrapper avec Navbar + Footer |

### Composants de page — Home

| Composant interne | Props | Description |
|-------------------|-------|-------------|
| HeroSection | — | Full-viewport bg image, overlay, titre, sous-titre, CTAs |
| DonationWidget | — | Toggle freq, pills montant, impact text, CTA — **glass card** |
| MissionSection | — | 3 images collage, label, heading, body text |
| StatsCarousel | — | 4 stat cards avec animated counters |
| ProgrammeSelector | `tabs: ProgrammeTab[]` | 5 onglets avec cross-fade content |
| CTASection | `heading, buttonText, bgImage?` | Banner CTA full-width |

### Composants de page — Notre Impact

| Composant interne | Props | Description |
|-------------------|-------|-------------|
| ImpactHero | — | Hero avec impact-hero.jpg |
| MetricsDashboard | `metrics: Metric[]` | 4 cartes avec compteurs animés |
| InteractiveMap | `locations: MapLocation[]` | Carte SVG avec dots pulsants |
| FieldReport | `report: ReportData` | Rapport terrain image + texte |
| TestimonialCard | `quote, author, role, image` | Témoignage avec portrait |

### Composants de page — Faire un Don

| Composant interne | Props | Description |
|-------------------|-------|-------------|
| DonationWizard | — | **4-step wizard** — state machine interne |
| ├── StepFrequency | `freq, onChange` | Toggle mensuel/ponctuel/annuel |
| ├── StepAmount | `amount, onChange, freq` | Pills + input custom + impact |
| ├── StepPersonal | `info, onChange` | Prénom, Nom, Email |
| ├── StepPayment | `method, onChange` | Card/PayPal/Transfer placeholders |
| └── StepConfirmation | `donation: DonationData` | Success animation, récap, reçu |
| ImpactCalculator | — | Slider + équivalences visuelles |
| FAQAccordion | `items: FAQItem[]` | shadcn/ui Accordion |

### Composants de page — Campagnes

| Composant interne | Props | Description |
|-------------------|-------|-------------|
| CampaignCard | `campaign: Campaign` | Image, titre, progress bar, donateurs, jours restants |
| SuccessStoryCard | `story: SuccessStory` | Grande carte avec quote et attribution |
| CampaignTypeCard | `type: CampaignType` | Icon + titre + description |

### Composants de page — ProgrammeDetail (dynamic)

| Composant interne | Props | Description |
|-------------------|-------|-------------|
| ProgrammeHero | `programme: Programme` | Hero coloré + stat badge |
| ProblemSection | `stat: number, text: string` | Grand chiffre + explication |
| SolutionPillars | `pillars: Pillar[]` | 3 icon cards |
| ResultsGrid | `results: Result[]` | 4 animated metrics |
| CaseStudy | `study: CaseStudy` | Before/after, quote, CTA |

---

## 3. Liste des optimisations UX & techniques (priorisées)

### P0 — Critique (bloquant production)

| # | Optimisation | Impact | Effort |
|---|-------------|--------|--------|
| 1 | **Intégration Stripe Elements** — Paiement réel avec gestion d'erreurs | Conversion +++ | 2-3j |
| 2 | **Backend API** — Données dynamiques, auth donateurs, gestion campagnes | Fonctionnalité +++ | 5-7j |
| 3 | **Images WebP/AVIF** — Conversion + srcset + lazy loading LQIP | Performance +++ | 1j |
| 4 | **i18n FR/EN complet** — react-i18next avec switch de langue | Portée +++ | 2j |
| 5 | **Espace donateur** — Dashboard perso, historique, reçus fiscaux | Rétention +++ | 3-4j |

### P1 — Haute priorité

| # | Optimisation | Impact | Effort |
|---|-------------|--------|--------|
| 6 | SEO meta tags dynamiques + Open Graph + Schema.org | Acquisition ++ | 1j |
| 7 | Analytics GA4 + Meta Pixel funnel tracking | Mesure ++ | 0.5j |
| 8 | Tests E2E Cypress (parcours don complet) | Qualité ++ | 2j |
| 9 | PWA — Service worker, offline, manifest | Engagement ++ | 1j |
| 10 | Code splitting React.lazy() par route | Performance ++ | 0.5j |

### P2 — Moyenne priorité

| # | Optimisation | Impact | Effort |
|---|-------------|--------|--------|
| 11 | Carte interactive Leaflet avec GeoJSON réel | Engagement + | 2j |
| 12 | Newsletter SendGrid/Mailchimp integration | Rétention + | 1j |
| 13 | Tests unitaires Vitest (DonationWizard, forms) | Qualité + | 2j |
| 14 | Storybook documentation visuelle | DX + | 1j |
| 15 | Rate limiting + protection formulaire don | Sécurité + | 0.5j |

### P3 — Basse priorité

| # | Optimisation | Impact | Effort |
|---|-------------|--------|--------|
| 16 | GSAP ScrollTrigger pinned sections | Visuel ~ | 1j |
| 17 | Blog CMS headless (Strapi/Sanity) | Contenu ~ | 2j |
| 18 | Webhooks Slack pour notifications dons | Ops ~ | 0.5j |
| 19 | A/B testing framework CTA/montants | Conversion ~ | 1j |
| 20 | Widget don embarquable (iframe) | Acquisition ~ | 1j |

---

## 4. Commandes concrètes pour démarrer le prototype

### Cloner et installer
```bash
# Cloner le repository
git clone <repository-url>
cd aqua-pour-tous

# Installer les dépendances
npm install
```

### Développement
```bash
# Lancer le serveur de développement
npm run dev
# → http://localhost:5173
```

### Production
```bash
# Build optimisé pour la production
npm run build

# Preview du build local
npm run preview
# → http://localhost:4173
```

### Déploiement rapide

**Netlify :**
```bash
npm run build
npx netlify-cli deploy --dir=dist --prod
```

**Vercel :**
```bash
npm run build
npx vercel --prod
```

**GitHub Pages :**
```bash
npm run build
# Le build produit des assets avec chemins relatifs
git subtree push --prefix dist origin gh-pages
```

### Audit Lighthouse CI
```bash
# Installer Lighthouse CI
npm install -g @lhci/cli

# Build puis audit
npm run build
lhci autorun --collect.url=http://localhost:4173
```

---

*Document synthétique — Aqua Pour Tous MVP — Juin 2026*
*Prototype déployé : https://rwj2f7p7y3c3m.kimi.page*
