# Guide de Style — Aqua Pour Tous

## 1. Palette de couleurs

### Couleurs principales

| Token | Hex | Usage |
|-------|-----|-------|
| `--primary` | `#FFFFFF` | Texte principal sur fond sombre, icônes |
| `--accent` | `#FFCC00` | CTA, highlights, accents — or vif |
| `--accent-hover` | `#FFB800` | CTA au survol |
| `--brand-dark` | `#0A0A0A` | Fonds principaux (hero, sections sombres) |
| `--brand-black` | `#000000` | Overlays profonds |
| `--water-blue` | `#00A4C6` | Bleu eau (sections programmes, accents narratifs) |
| `--water-blue-deep` | `#007A99` | Bleu eau survol/pression |
| `--sand` | `#F5F0E6` | Fonds clairs chauds — sable/beige |
| `--sand-dark` | `#EBE3D5` | Fonds secondaires — sable plus profond |
| `--text-primary` | `#1A1A1A` | Texte sur fonds clairs |
| `--text-muted` | `#737373` | Texte secondaire, labels, captions |
| `--text-light` | `#A3A3A3` | Texte tertiaire, placeholders |
| `--success` | `#2D8A4E` | États de succès, confirmations |
| `--error` | `#C0392B` | États d'erreur, validation |
| `--glass` | `rgba(255,255,255,0.08)` | Surfaces glass-morphism |

### Règles d'usage
- **Sections sombres** : `background: --brand-dark`, `color: --primary`
- **Sections claires** : `background: --sand`, `color: --text-primary`
- **Sections eau** : `background: --water-blue`, `color: --primary`
- **Accent or** : Réservé exclusivement aux CTA, points de données highlights, feedback interactif

---

## 2. Typographie

### Familles de polices

| Rôle | Police | Poids | Notes |
|------|--------|-------|-------|
| Display | Poppins | 900 (Black) | Titres majeurs, toujours uppercase, letter-spacing -0.02em |
| Corps / UI | Inter | 400, 500 | Sans-serif géométrique propre |
| Mono (optionnel) | JetBrains Mono | 400 | Statistiques, données chiffrées |

### Échelle typographique (fluide, clamp)

| Élément | Mobile | Desktop (≥1024px) | Hauteur de ligne | Letter-spacing |
|---------|--------|---------------------|------------------|----------------|
| Display XL | 40px | 120px | 0.9 | -0.02em |
| Display L | 32px | 80px | 0.9 | -0.02em |
| H1 | 28px | 64px | 1.0 | -0.01em |
| H2 | 24px | 48px | 1.1 | -0.01em |
| H3 | 20px | 32px | 1.2 | 0 |
| Corps | 16px | 18px | 1.65 | 0 |
| Caption | 12px | 14px | 1.5 | 0.05em |
| Lien nav | 14px | 14px | 1.0 | 0 |
| Texte CTA | 12px | 12px | 1.0 | 0.05em |

- Tous les textes Display, H1, H2 : `text-transform: uppercase`
- Corps : `font-weight: 400` pour le confort de lecture

---

## 3. Espacements

### Système de base
- Unité de base : **8px**
- Padding vertical des sections : `clamp(80px, 12vh, 160px)`
- Largeur max du contenu : **1280px**, centré
- Padding horizontal de page : 24px (mobile) → 48px (tablette) → 80px (desktop)
- Gap de grille : 24px (mobile) → 32px (desktop)

---

## 4. Composants

### Bouton Primaire (CTA)
```
background: #FFCC00
color: #0A0A0A
border-radius: 9999px
padding: 16px 36px
font-weight: 600
font-size: 12px
letter-spacing: 0.05em
text-transform: uppercase
```
**Survol** : `background: #FFB800`, `transform: scale(1.03)`, `box-shadow: 0 8px 32px rgba(255,204,0,0.25)`
**Transition** : `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`

### Bouton Secondaire (Outline)
```
background: transparent
border: 1px solid rgba(255,255,255,0.3)
color: #FFFFFF
border-radius: 9999px
padding: 16px 36px
```
**Survol** : `background: rgba(255,255,255,0.1)`, `border-color: rgba(255,255,255,0.5)`

### Carte Glass-morphism
```
background: rgba(255,255,255,0.08)
backdrop-filter: blur(16px)
border: 1px solid rgba(255,255,255,0.1)
border-radius: 16px
padding: 32px
```

### Navigation
- Barre fixe en haut, `background: transparent` → `rgba(10,10,10,0.95)` avec `backdrop-filter: blur(12px)` au scroll
- Hauteur : 80px
- Gauche : Logo (icône goutte + "AQUA POUR TOUS")
- Droite : Liens nav + CTA pill "FAIRE UN DON"
- CTA pill : `background: #FFCC00`, `border-radius: 9999px`, `padding: 12px 28px`

---

## 5. Animations

### Tokens d'easing

| Nom | Valeur | Usage |
|-----|--------|-------|
| `ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrées principales |
| `ease-out-quart` | `cubic-bezier(0.25, 1, 0.5, 1)` | Révélations de cartes |
| `ease-in-out-sine` | `cubic-bezier(0.37, 0, 0.63, 1)` | Parallax scroll-triggered |
| `ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Hover bounces, toggles |

### Patterns globaux

**Séquence de chargement de page :**
1. Navbar fade in : `opacity: 0 → 1`, `duration: 0.6s`, `ease-out-expo`
2. Contenu hero stagger : chaque élément `translateY(40px) → 0`, `opacity: 0 → 1`, `stagger: 0.12s`, `duration: 0.8s`

**Entrée au scroll (défaut) :**
- Seuil : 20% du viewport
- `translateY(30px) → 0`, `opacity: 0 → 1`, `duration: 0.6s`, `ease-out-expo`
- Enfants stagger : `stagger: 0.08s`

**Reduced motion :**
- `@media (prefers-reduced-motion: reduce)` : toutes les animations désactivées, états statiques

---

## 6. Micro-copy FR/EN

### Exemples de micro-copy optimisée

| Contexte | Français | English |
|----------|----------|---------|
| CTA principal | Faire un don | Give now |
| CTA donation widget | Rejoignez le mouvement | Join the movement |
| Impact donation | Votre don fournit de l'eau potable à {n} personnes | Your gift provides clean water to {n} people |
| Confirmation don | Merci pour votre générosité ! | Thank you for your generosity! |
| Numéro reçu | Votre reçu : APT-{year}-{id} | Your receipt: APT-{year}-{id} |
| Suivi impact | Suivre mon impact | Track my impact |
| Newsletter placeholder | Votre adresse email | Your email address |
| Erreur formulaire | Ce champ est requis | This field is required |
| Erreur email | Veuillez entrer un email valide | Please enter a valid email |
| Loading | Chargement... | Loading... |
| Menu mobile | Menu | Menu |
| Fermer | Fermer | Close |
| En savoir plus | En savoir plus | Learn more |
| Partager | Partager | Share |
| Copié ! | Copié ! | Copied! |

---

## 7. Breakpoints responsive

| Nom | Largeur | Changements clés |
|-----|---------|------------------|
| Mobile | < 768px | Colonne unique, nav hamburger, padding réduit |
| Tablette | 768–1023px | Grilles 2 colonnes, padding moyen |
| Desktop | ≥ 1024px | Layout complet, 3-4 colonnes, parallax actif |

---

## 8. Icônes

Utiliser **Lucide React** pour toutes les icônes :

| Contexte | Icône Lucide |
|----------|-------------|
| Logo eau | `Droplets` |
| Navigation menu | `Menu`, `X` |
| Don/CTA | `Heart`, `ArrowRight` |
| Social | `Instagram`, `Linkedin`, `Youtube` |
| Contact | `Mail`, `Phone`, `MapPin` |
| Programmes | `HeartPulse`, `GraduationCap`, `Users`, `Shield`, `TrendingUp` |
| Stats | `Users`, `Wrench`, `Globe`, `Activity` |
| UI | `ChevronDown`, `ChevronLeft`, `ChevronRight`, `Check`, `Copy` |

---

*Guide de style — Aqua Pour Tous MVP — Juin 2026*
