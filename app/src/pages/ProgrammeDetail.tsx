import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Droplets,
  BookOpen,
  Wrench,
  Heart,
  Users,
  Share2,
  ArrowRight,
  HandHeart,
  GraduationCap,
  Stethoscope,
  Filter,
  TrendingUp,
} from 'lucide-react';

const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number];
const easeSpring = [0.34, 1.56, 0.64, 1] as [number, number, number, number];

/* ═══════════════════════════════════════════
   Programme data for all 3 slugs
   ═══════════════════════════════════════════ */
interface ProgrammeData {
  slug: string;
  overline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  statBadge: string;
  problemOverline: string;
  problemTitle: string;
  problemBody: string;
  bigStatNumber: string;
  bigStatLabel: string;
  solutionTitle: string;
  pillars: {
    number: string;
    icon: typeof Droplets;
    title: string;
    body: string;
  }[];
  results: { value: string; label: string }[];
  caseStudy: {
    image: string;
    title: string;
    body: string;
    quote: string;
    quoteAuthor: string;
  };
  actionCards: {
    icon: typeof Heart;
    iconColor: string;
    title: string;
    body: string;
    cta: string;
    ctaStyle: 'primary' | 'outline';
    ctaLink: string;
  }[];
  ctaBanner: {
    headline: string;
    body: string;
    buttonText: string;
  };
  relatedProgrammes: {
    slug: string;
    label: string;
    title: string;
    image: string;
  }[];
}

const programmes: Record<string, ProgrammeData> = {
  'eau-scolaire': {
    slug: 'eau-scolaire',
    overline: 'PROGRAMME',
    heroTitle: "L'eau \u00E0 l'\u00E9cole change tout",
    heroSubtitle:
      "Quand les enfants ont acc\u00E8s \u00E0 l'eau potable \u00E0 l'\u00E9cole, les absences chutent, la concentration augmente, et l'avenir s'\u00E9claircit.",
    heroImage: '/programme-education.jpg',
    statBadge: '14 000+ \u00C9COLES \u00C9QUIP\u00C9ES',
    problemOverline: "LE PROBL\u00C8ME",
    problemTitle: "Sans eau, pas d'\u00E9ducation",
    problemBody:
      "Dans le monde, 31% des \u00E9coles n'ont pas acc\u00E8s \u00E0 l'eau potable. Les enfants \u2014 surtout les filles \u2014 passent des heures \u00E0 chercher de l'eau au lieu d'\u00E9tudier. Les maladies diarrh\u00E9iques li\u00E9es \u00E0 l'eau contamin\u00E9e sont la premi\u00E8re cause d'absent\u00E9isme scolaire dans les pays en d\u00E9veloppement.",
    bigStatNumber: '31%',
    bigStatLabel: "des \u00E9coles dans le monde n'ont pas d'eau potable",
    solutionTitle: 'Une approche compl\u00E8te et durable',
    pillars: [
      {
        number: '01',
        icon: Droplets,
        title: 'Infrastructure',
        body: "Forages, pompes manuelles, syst\u00E8mes de filtration et fontaines adapt\u00E9es au contexte de chaque \u00E9cole. Nos installations sont con\u00E7ues pour durer 20 ans.",
      },
      {
        number: '02',
        icon: BookOpen,
        title: "\u00C9ducation \u00E0 l'hygi\u00E8ne",
        body: "Nous formons les enseignants et cr\u00E9ons des programmes \u00E9ducatifs sur l'hygi\u00E8ne des mains et la sanitation. Les enfants deviennent des ambassadeurs de sant\u00E9 dans leur famille.",
      },
      {
        number: '03',
        icon: Wrench,
        title: 'Maintenance locale',
        body: "Chaque \u00E9cole forme un comit\u00E9 de maintenance avec des parents et des enseignants. Nous fournissons les outils et les pi\u00E8ces de rechange pour 5 ans.",
      },
    ],
    results: [
      { value: '14 200', label: '\u00E9coles avec acc\u00E8s \u00E0\u00A0l\'eau potable' },
      { value: '2.8M', label: 'enfants b\u00E9n\u00E9ficiaires depuis 2015' },
      { value: '62%', label: 'de r\u00E9duction des absences pour maladie' },
      { value: '94%', label: 'de durabilit\u00E9 des installations \u00E0 5 ans' },
    ],
    caseStudy: {
      image: '/impact-report-q4.jpg',
      title: "L'\u00E9cole de San Marcos, Guatemala",
      body: "Avant notre intervention, les \u00E9l\u00E8ves de San Marcos marchaient 3 kilom\u00E8tres pour chercher de l'eau. Les absences atteignaient 40%. En 2023, nous avons install\u00E9 un syst\u00E8me de filtration et deux fontaines. Aujourd'hui, l'absent\u00E9isme est sous les 8% et les r\u00E9sultats scolaires ont augment\u00E9 de 35%.",
      quote: "L'eau a transform\u00E9 notre \u00E9cole. Les enfants sont plus concentr\u00E9s, plus heureux.",
      quoteAuthor: 'Prof. Carlos Mendez',
    },
    actionCards: [
      {
        icon: Heart,
        iconColor: 'text-[#FFCC00]',
        title: 'Faire un don',
        body: "\u20AC50 \u00E9quipent une \u00E9cole de fontaines potables. \u20AC200 financent un syst\u00E8me de filtration complet.",
        cta: 'DONNER MAINTENANT',
        ctaStyle: 'primary',
        ctaLink: '/faire-un-don',
      },
      {
        icon: Users,
        iconColor: 'text-[#00A4C6]',
        title: 'Cr\u00E9er une campagne',
        body: "Mobilisez votre \u00E9cole, votre universit\u00E9 ou votre association pour financer un projet d'eau.",
        cta: 'CR\u00C9ER MA CAMPAGNE',
        ctaStyle: 'outline',
        ctaLink: '/campagnes',
      },
      {
        icon: Share2,
        iconColor: 'text-[#FFCC00]',
        title: 'Sensibiliser',
        body: 'Partagez nos histoires sur les r\u00E9seaux sociaux. La sensibilisation est le premier pas vers\u00A0l\'action.',
        cta: 'PARTAGER',
        ctaStyle: 'outline',
        ctaLink: '#',
      },
    ],
    ctaBanner: {
      headline: 'Chaque enfant m\u00E9rite de boire \u00E0\u00A0l\'\u00E9cole',
      body: "Avec votre aide, nous pouvons \u00E9quiper 1 000 \u00E9coles suppl\u00E9mentaires d'ici 2026.",
      buttonText: 'FAIRE UN DON',
    },
    relatedProgrammes: [
      {
        slug: 'sante',
        label: 'PROGRAMME',
        title: 'Sant\u00E9 & Hygi\u00E8ne',
        image: '/programme-health.jpg',
      },
      {
        slug: 'femmes',
        label: 'PROGRAMME',
        title: 'Femmes & Autonomisation',
        image: '/programme-women.jpg',
      },
    ],
  },
  sante: {
    slug: 'sante',
    overline: 'PROGRAMME',
    heroTitle: "L'eau, c'est la sant\u00E9",
    heroSubtitle:
      "L'acc\u00E8s \u00E0 l'eau potable et aux pratiques d'hygi\u00E8ne est le premier rempart contre les maladies et la premi\u00E8re \u00E9tape vers une vie meilleure.",
    heroImage: '/programme-health.jpg',
    statBadge: '3M+ DE PERSONNES FORM\u00C9ES',
    problemOverline: "LE PROBL\u00C8ME",
    problemTitle: "829 000 vies perdues chaque ann\u00E9e",
    problemBody:
      "829 000 personnes meurent chaque ann\u00E9e de maladies diarrh\u00E9iques li\u00E9es \u00E0 l'eau \u2014 dont la majorit\u00E9 sont des enfants de moins de 5 ans. L'absence de stations de lavage des mains et d'\u00E9ducation sanitaire perp\u00E9tue ce fl\u00E9au pourtant \u00E9vitable.",
    bigStatNumber: '829K',
    bigStatLabel: 'personnes meurent chaque ann\u00E9e de maladies li\u00E9es \u00E0\u00A0l\'eau',
    solutionTitle: 'Une approche holistique de la sant\u00E9',
    pillars: [
      {
        number: '01',
        icon: HandHeart,
        title: 'Stations de lavage des mains',
        body: "Nous installons des stations de lavage des mains dans les \u00E9coles, les centres de sant\u00E9 et les points d'eau communautaires. Un geste simple qui sauve des vies.",
      },
      {
        number: '02',
        icon: Stethoscope,
        title: '\u00C9ducation sanitaire',
        body: "Nos \u00E9quipes form\u00E9es enseignent les bonnes pratiques d'hygi\u00E8ne aux enfants et aux familles. La pr\u00E9vention passe par la connaissance.",
      },
      {
        number: '03',
        icon: Filter,
        title: 'Filtres domestiques',
        body: "Distribution de filtres \u00E0 eau domestiques et formation \u00E0 leur utilisation et maintenance. Chaque famille peut purifier son eau au quotidien.",
      },
    ],
    results: [
      { value: '-70%', label: 'de maladies diarrh\u00E9iques' },
      { value: '+85%', label: 'de pratiques\u00A0d\'hygi\u00E8ne am\u00E9lior\u00E9es' },
      { value: '3M', label: 'de personnes form\u00E9es \u00E0\u00A0l\'hygi\u00E8ne' },
      { value: '94%', label: 'de durabilit\u00E9 des installations' },
    ],
    caseStudy: {
      image: '/impact-report-q1.jpg',
      title: 'Le village de S\u00E9gou, Mali',
      body: "Avant 2022, le village de S\u00E9gou comptait une incidence de maladies diarrh\u00E9iques de 80% chez les enfants de moins de 5 ans. Apr\u00E8s l'installation de 3 stations de lavage des mains et la distribution de 120 filtres domestiques, ce taux est pass\u00E9 \u00E0 8% en 18 mois.",
      quote: "Nos enfants ne tombent plus malades. Les filtres ont tout chang\u00E9 pour notre village.",
      quoteAuthor: 'Aminata Diallo, cheffe du comit\u00E9 de sant\u00E9',
    },
    actionCards: [
      {
        icon: Heart,
        iconColor: 'text-[#FFCC00]',
        title: 'Faire un don',
        body: "\u20AC25 fournissent un kit d'hygi\u00E8ne complet pour une famille. \u20AC100 \u00E9quipent une \u00E9cole de stations de lavage des mains.",
        cta: 'DONNER MAINTENANT',
        ctaStyle: 'primary',
        ctaLink: '/faire-un-don',
      },
      {
        icon: Users,
        iconColor: 'text-[#00A4C6]',
        title: 'Cr\u00E9er une campagne',
        body: "Rassemblez vos proches pour financer des kits d'hygi\u00E8ne et des formations sanitaires.",
        cta: 'CR\u00C9ER MA CAMPAGNE',
        ctaStyle: 'outline',
        ctaLink: '/campagnes',
      },
      {
        icon: Share2,
        iconColor: 'text-[#FFCC00]',
        title: 'Sensibiliser',
        body: "Parlez de nos programmes sant\u00E9 autour de vous. Chaque voix compte pour sensibiliser \u00E0\u00A0la cause de l'eau.",
        cta: 'PARTAGER',
        ctaStyle: 'outline',
        ctaLink: '#',
      },
    ],
    ctaBanner: {
      headline: "Personne ne devrait tomber malade \u00E0\u00A0cause de l'eau",
      body: "Rejoignez-nous pour \u00E9liminer les maladies li\u00E9es \u00E0 l'eau d'ici 2030.",
      buttonText: 'FAIRE UN DON',
    },
    relatedProgrammes: [
      {
        slug: 'eau-scolaire',
        label: 'PROGRAMME',
        title: "Eau \u00E0 l'\u00C9cole",
        image: '/programme-education.jpg',
      },
      {
        slug: 'femmes',
        label: 'PROGRAMME',
        title: 'Femmes & Autonomisation',
        image: '/programme-women.jpg',
      },
    ],
  },
  femmes: {
    slug: 'femmes',
    overline: 'PROGRAMME',
    heroTitle: "Les femmes, actrices du\u00A0changement",
    heroSubtitle:
      "Quand les femmes prennent la t\u00EAte des projets d'eau, les communaut\u00E9s enti\u00E8res se transforment. L'autonomisation des femmes est au c\u0153ur de notre mission.",
    heroImage: '/programme-women.jpg',
    statBadge: '300+ COMIT\u00C9S F\u00C9MININS CR\u00C9\u00C9S',
    problemOverline: "LE PROBL\u00C8ME",
    problemTitle: '200 millions d\'heures perdues chaque jour',
    problemBody:
      "Les femmes et les filles consacrent 200 millions d'heures par jour \u00E0 la collecte d'eau dans le monde. Ce temps vol\u00E9 \u00E0 l'\u00E9ducation, au travail et \u00E0 la vie emp\u00EAche des millions de femmes de r\u00E9aliser leur potentiel.",
    bigStatNumber: '200M',
    bigStatLabel: "d'heures perdues chaque jour par les femmes \u00E0\u00A0chercher de l'eau",
    solutionTitle: 'Autonomiser, former, financer',
    pillars: [
      {
        number: '01',
        icon: Users,
        title: "Comit\u00E9s d'eau f\u00E9minins",
        body: "Nous cr\u00E9ons et soutenons des comit\u00E9s de gestion de l'eau enti\u00E8rement f\u00E9minins. Les femmes deviennent d\u00E9cideuses et gestionnaires de leurs ressources en eau.",
      },
      {
        number: '02',
        icon: GraduationCap,
        title: 'Formation entrepreneuriale',
        body: "Nous formons les femmes aux m\u00E9tiers de l'eau \u2014 maintenance, gestion, plomberie \u2014 pour qu'elles deviennent des professionnelles autonomes.",
      },
      {
        number: '03',
        icon: TrendingUp,
        title: 'Microcr\u00E9dits',
        body: "Gr\u00E2ce \u00E0 nos partenaires microfinance, nous offrons l'acc\u00E8s au cr\u00E9dit pour que les femmes puissent lancer leurs entreprises li\u00E9es \u00E0\u00A0l'eau.",
      },
    ],
    results: [
      { value: '+300', label: "comit\u00E9s d'eau f\u00E9minins cr\u00E9\u00E9s" },
      { value: '+5 000', label: 'femmes form\u00E9es aux m\u00E9tiers de\u00A0l\'eau' },
      { value: '\u20AC2M', label: 'de revenus g\u00E9n\u00E9r\u00E9s par les entrepreneures' },
      { value: '85%', label: "d'augmentation du taux de scolarisation des filles" },
    ],
    caseStudy: {
      image: '/programme-women.jpg',
      title: 'Le groupement de Koutiala, Mali',
      body: "En 2021, 12 femmes du village de Koutiala ont form\u00E9 le premier comit\u00E9 d'eau f\u00E9minin de la r\u00E9gion. Aujourd'hui, elles g\u00E8rent 3 puits, forment d'autres femmes, et ont lanc\u00E9 une coop\u00E9rative de vente d'eau purifi\u00E9e g\u00E9n\u00E9rant des revenus pour toute la communaut\u00E9.",
      quote: "Avant, nous attendions que l'eau vienne \u00E0 nous. Maintenant, c'est nous qui apportons l'eau au village.",
      quoteAuthor: 'Kadidia Ouattara, pr\u00E9sidente du comit\u00E9',
    },
    actionCards: [
      {
        icon: Heart,
        iconColor: 'text-[#FFCC00]',
        title: 'Faire un don',
        body: "\u20AC60 offrent une formation compl\u00E8te \u00E0 une femme. \u20AC250 lancent une micro-entreprise d'eau.",
        cta: 'DONNER MAINTENANT',
        ctaStyle: 'primary',
        ctaLink: '/faire-un-don',
      },
      {
        icon: Users,
        iconColor: 'text-[#00A4C6]',
        title: 'Devenir mentor',
        body: "Partagez votre expertise en gestion, comptabilit\u00E9 ou marketing avec une entrepreneure de l'eau.",
        cta: 'DEVENIR MENTOR',
        ctaStyle: 'outline',
        ctaLink: '/contact',
      },
      {
        icon: Share2,
        iconColor: 'text-[#FFCC00]',
        title: 'Sensibiliser',
        body: "C\u00E9l\u00E9brez les femmes qui changent le monde de l'eau. Partagez leurs histoires.",
        cta: 'PARTAGER',
        ctaStyle: 'outline',
        ctaLink: '#',
      },
    ],
    ctaBanner: {
      headline: "Chaque femme m\u00E9rite l'autonomie par l'eau",
      body: "Aidez-nous \u00E0 cr\u00E9er 500 nouveaux comit\u00E9s d'eau f\u00E9minins d'ici 2027.",
      buttonText: 'FAIRE UN DON',
    },
    relatedProgrammes: [
      {
        slug: 'eau-scolaire',
        label: 'PROGRAMME',
        title: "Eau \u00E0 l'\u00C9cole",
        image: '/programme-education.jpg',
      },
      {
        slug: 'sante',
        label: 'PROGRAMME',
        title: 'Sant\u00E9 & Hygi\u00E8ne',
        image: '/programme-health.jpg',
      },
    ],
  },
};

/* ─── Animated counter component ─── */
function AnimatedNumber({ value }: { value: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: easeOutExpo }}
    >
      {value}
    </motion.span>
  );
}

/* ═══════════════════════════════════════════
   Main Programme Detail Page
   ═══════════════════════════════════════════ */
export default function ProgrammeDetail() {
  const { slug } = useParams<{ slug: string }>();
  const data = useMemo(() => {
    if (!slug || !programmes[slug]) return programmes['eau-scolaire'];
    return programmes[slug];
  }, [slug]);

  return (
    <div className="font-body">
      {/* ════════ Section 1: Hero ════════ */}
      <section className="relative min-h-[70vh] flex items-end pb-16 md:pb-20 pt-32 px-6 md:px-12 lg:px-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            src={data.heroImage}
            alt={data.heroTitle}
            className="w-full h-full object-cover"
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: easeOutExpo }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,10,10,0.5)] to-[rgba(10,10,10,0.8)]" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto w-full">
          <motion.p
            className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#FFCC00] font-body"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
          >
            {data.overline}
          </motion.p>
          <motion.h1
            className="font-display font-black uppercase tracking-[-0.02em] text-white mt-4 max-w-[900px]"
            style={{ fontSize: 'clamp(40px, 8vw, 100px)', lineHeight: 0.9 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.12 }}
          >
            {data.heroTitle}
          </motion.h1>
          <motion.p
            className="mt-6 text-[18px] text-white/80 font-body max-w-[560px]"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.24 }}
          >
            {data.heroSubtitle}
          </motion.p>
          <motion.div
            className="mt-6 inline-block bg-[#FFCC00] text-[#0A0A0A] font-bold text-[13px] tracking-[0.05em] uppercase rounded-full px-6 py-2.5"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5, ease: easeSpring }}
          >
            {data.statBadge}
          </motion.div>
        </div>
      </section>

      {/* ════════ Section 2: Problem ════════ */}
      <section className="bg-[#F5F0E6] py-[clamp(80px,10vh,140px)] px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            <p className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#00A4C6] font-body">
              {data.problemOverline}
            </p>
            <h2
              className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] mt-2"
              style={{ fontSize: 'clamp(24px, 3vw, 40px)', lineHeight: 1.1 }}
            >
              {data.problemTitle}
            </h2>
            <p className="mt-6 text-[16px] text-[#1A1A1A] font-body leading-[1.7] max-w-[480px]">
              {data.problemBody}
            </p>
          </motion.div>

          {/* Right: big stat */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
          >
            <span
              className="font-display font-black text-[#00A4C6] block leading-[0.9]"
              style={{ fontSize: 'clamp(80px, 15vw, 200px)', opacity: 0.15 }}
            >
              {data.bigStatNumber}
            </span>
            <p className="mt-4 text-[16px] font-medium text-[#737373] font-body max-w-[280px] mx-auto lg:mx-0">
              {data.bigStatLabel}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ════════ Section 3: Solution Pillars ════════ */}
      <section className="bg-[#0A0A0A] py-[clamp(80px,10vh,140px)] px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto">
          <motion.p
            className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#FFCC00] font-body text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            NOTRE SOLUTION
          </motion.p>
          <motion.h2
            className="font-display font-black uppercase tracking-[-0.01em] text-white text-center mt-2"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
          >
            {data.solutionTitle}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {data.pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.number}
                  className="relative bg-[rgba(255,255,255,0.08)] backdrop-blur-[16px] border border-[rgba(255,255,255,0.08)] rounded-2xl p-10 md:p-12 hover:border-[rgba(255,255,255,0.2)] hover:-translate-y-1.5 transition-all duration-300"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.15,
                    ease: easeOutExpo,
                  }}
                >
                  <span
                    className="font-display font-black text-[56px] text-white leading-none block"
                    style={{ opacity: 0.08 }}
                  >
                    {pillar.number}
                  </span>
                  <motion.div
                    className="-mt-5 mb-4"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: i * 0.15 + 0.15,
                      ease: easeSpring,
                    }}
                  >
                    <Icon
                      className="w-8 h-8"
                      style={{
                        color:
                          i === 1
                            ? '#FFCC00'
                            : '#00A4C6',
                      }}
                    />
                  </motion.div>
                  <h3 className="font-display font-bold text-[22px] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14px] text-white/70 font-body leading-[1.65]">
                    {pillar.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════ Section 4: Results ════════ */}
      <section className="bg-[#F5F0E6] py-[clamp(80px,10vh,140px)] px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto">
          <motion.p
            className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#00A4C6] font-body"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            R&Eacute;SULTATS
          </motion.p>
          <motion.h2
            className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] mt-2"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
          >
            Les chiffres parlent
          </motion.h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {data.results.map((result, i) => (
              <motion.div
                key={result.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: easeOutExpo,
                }}
              >
                <span
                  className="font-display font-black text-[#00A4C6] block"
                  style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
                >
                  <AnimatedNumber value={result.value} />
                </span>
                <p className="mt-1 text-[14px] text-[#737373] font-body">
                  {result.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ Section 5: Case Study ════════ */}
      <section className="bg-[#0A0A0A] py-[clamp(80px,10vh,140px)] px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
          >
            <img
              src={data.caseStudy.image}
              alt={data.caseStudy.title}
              className="w-full aspect-[4/3] object-cover rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
            />
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
          >
            <p className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#FFCC00] font-body">
              &Eacute;TUDE DE CAS
            </p>
            <h2
              className="font-display font-black uppercase tracking-[-0.01em] text-white mt-2"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)', lineHeight: 1.1 }}
            >
              {data.caseStudy.title}
            </h2>
            <p className="mt-6 text-[16px] text-white/80 font-body leading-[1.7]">
              {data.caseStudy.body}
            </p>

            {/* Quote */}
            <motion.blockquote
              className="mt-6 border-l-[3px] border-[#FFCC00] pl-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5, ease: easeOutExpo }}
            >
              <p className="text-[15px] text-white/60 font-body italic leading-relaxed">
                &ldquo;{data.caseStudy.quote}&rdquo;
              </p>
              <cite className="not-italic mt-2 block text-[13px] text-[#A3A3A3] font-body">
                &mdash; {data.caseStudy.quoteAuthor}
              </cite>
            </motion.blockquote>

            <motion.a
              href="/faire-un-don"
              className="inline-flex items-center gap-2 mt-8 text-[#FFCC00] font-semibold text-[14px] font-body hover:underline"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              FINANCER CE PROGRAMME <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ════════ Section 6: How to Help ════════ */}
      <section className="bg-[#F5F0E6] py-[clamp(80px,10vh,140px)] px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto">
          <motion.p
            className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#00A4C6] font-body text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            AGIR
          </motion.p>
          <motion.h2
            className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] text-center mt-2"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
          >
            Vous pouvez changer des vies
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {data.actionCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  className="bg-white rounded-2xl p-8 md:p-10 text-center shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)] transition-all duration-350"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.12,
                    ease: easeOutExpo,
                  }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: i * 0.12 + 0.1,
                      ease: easeSpring,
                    }}
                  >
                    <Icon className={`w-9 h-9 mx-auto ${card.iconColor}`} />
                  </motion.div>
                  <h3 className="mt-5 font-display font-bold text-[20px] text-[#1A1A1A]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[14px] text-[#737373] font-body leading-[1.6]">
                    {card.body}
                  </p>
                  <Link
                    to={card.ctaLink}
                    className={
                      'inline-block mt-5 font-semibold text-[12px] tracking-[0.05em] uppercase rounded-full py-3 px-7 transition-all duration-300 ' +
                      (card.ctaStyle === 'primary'
                        ? 'bg-[#FFCC00] text-[#0A0A0A] hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)]'
                        : 'bg-transparent border border-[#00A4C6] text-[#00A4C6] hover:bg-[#00A4C6] hover:text-white')
                    }
                  >
                    {card.cta}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════ Section 7: CTA Banner ════════ */}
      <section className="bg-[#00A4C6] py-20 px-6 md:px-12 lg:px-20">
        <motion.div
          className="max-w-[1280px] mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: easeOutExpo }}
        >
          <h2
            className="font-display font-black uppercase text-white tracking-[-0.01em]"
            style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.1 }}
          >
            {data.ctaBanner.headline}
          </h2>
          <p className="mt-4 text-[18px] text-white/90 font-body max-w-[600px] mx-auto">
            {data.ctaBanner.body}
          </p>
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: easeOutExpo }}
          >
            <Link
              to="/faire-un-don"
              className="inline-block bg-[#FFCC00] text-[#0A0A0A] font-semibold text-[12px] tracking-[0.05em] uppercase rounded-full py-4 px-9 hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
            >
              {data.ctaBanner.buttonText}
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ════════ Section 8: Related Programmes ════════ */}
      <section className="bg-[#0A0A0A] py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto">
          <motion.p
            className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#FFCC00] font-body text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            AUTRES PROGRAMMES
          </motion.p>
          <motion.h2
            className="font-display font-black uppercase tracking-[-0.01em] text-white text-center mt-2"
            style={{ fontSize: 'clamp(24px, 3vw, 36px)', lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
          >
            D&eacute;couvrez aussi
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 max-w-[800px] mx-auto">
            {data.relatedProgrammes.map((prog, i) => (
              <motion.div
                key={prog.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.15,
                  ease: easeOutExpo,
                }}
              >
                <Link
                  to={`/programmes/${prog.slug}`}
                  className="group block relative overflow-hidden rounded-xl"
                >
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full aspect-[16/9] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,10,0.8)] to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-[11px] font-medium tracking-[0.1em] text-[#FFCC00] uppercase font-body">
                      {prog.label}
                    </p>
                    <h3 className="font-display font-bold text-[20px] text-white mt-1 group-hover:text-[#00A4C6] transition-colors duration-300">
                      {prog.title}
                    </h3>
                  </div>
                  <ArrowRight className="absolute bottom-4 right-4 w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
