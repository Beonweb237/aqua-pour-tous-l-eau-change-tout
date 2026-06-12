import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  Gift,
  Trophy,
  Building2,
  GraduationCap,
  Users,
  Clock,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Easing tokens                                                      */
/* ------------------------------------------------------------------ */
const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number];
const easeSpring = [0.34, 1.56, 0.64, 1] as [number, number, number, number];

/* ------------------------------------------------------------------ */
/*  AnimatedProgressBar — animates width on viewport entry             */
/* ------------------------------------------------------------------ */
function AnimatedProgressBar({
  targetWidth,
  delay = 0.3,
}: {
  targetWidth: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setWidth(targetWidth), delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [inView, targetWidth, delay]);

  return (
    <div
      ref={ref}
      className="h-1.5 bg-[rgba(0,164,198,0.15)] rounded-full overflow-hidden"
    >
      <motion.div
        className="h-full rounded-full bg-[#00A4C6]"
        initial={{ width: 0 }}
        animate={{ width: `${width}%` }}
        transition={{ duration: 1.2, ease: easeOutExpo }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CampaignCard                                                       */
/* ------------------------------------------------------------------ */
interface CampaignData {
  image: string;
  category: string;
  title: string;
  organiser: string;
  raised: number;
  goal: number;
  donors: number;
  daysLeft: number;
}

function CampaignCard({ campaign, index }: { campaign: CampaignData; index: number }) {
  const percent = Math.round((campaign.raised / campaign.goal) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: easeOutExpo }}
      whileHover={{ y: -8, boxShadow: '0 16px 48px rgba(0,0,0,0.12)' }}
      className="bg-white rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-350"
      style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}
    >
      {/* Image */}
      <div className="overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
          src={campaign.image}
          alt={campaign.title}
          className="w-full aspect-[16/10] object-cover"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category badge */}
        <span className="inline-block bg-[#00A4C6] text-white rounded-full px-3 py-1 text-[11px] font-body font-semibold mb-3">
          {campaign.category}
        </span>

        {/* Title */}
        <h3 className="font-display font-bold text-xl text-[#1A1A1A] mb-1 leading-tight">
          {campaign.title}
        </h3>

        {/* Organiser */}
        <p className="font-body text-[13px] text-[#737373] mb-4">
          par {campaign.organiser}
        </p>

        {/* Progress bar */}
        <AnimatedProgressBar targetWidth={percent} delay={0.3 + index * 0.1} />

        {/* Stats row */}
        <div className="flex items-center justify-between mt-3 mb-4">
          <span className="font-body font-semibold text-sm text-[#1A1A1A]">
            {campaign.raised.toLocaleString('fr-FR')} € / {campaign.goal.toLocaleString('fr-FR')} €
          </span>
          <div className="flex items-center gap-1 text-[#737373]">
            <Users className="w-3.5 h-3.5" />
            <span className="font-body text-[13px]">{campaign.donors} donateurs</span>
          </div>
        </div>

        {/* Days left + CTA */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-[#737373]">
            <Clock className="w-3.5 h-3.5" />
            <span className="font-body text-[13px]">{campaign.daysLeft} jours restants</span>
          </div>
          <Link
            to="#"
            className="inline-flex items-center gap-1 font-body font-medium text-[13px] text-[#00A4C6] hover:gap-2 transition-all duration-300"
          >
            CONTRIBUER
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  SuccessStoryCard                                                   */
/* ------------------------------------------------------------------ */
interface SuccessStoryData {
  image: string;
  amount: string;
  quote: string;
  name: string;
  detail: string;
}

function SuccessStoryCard({
  story,
  index,
}: {
  story: SuccessStoryData;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: easeOutExpo }}
      whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(0,0,0,0.1)' }}
      className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-all duration-300"
      style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}
    >
      {/* Image with amount badge */}
      <div className="relative">
        <img
          src={story.image}
          alt={story.name}
          className="w-full aspect-[3/2] object-cover"
          loading="lazy"
        />
        <motion.span
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 + index * 0.15, ease: easeSpring }}
          className="absolute bottom-4 right-4 bg-[#FFCC00] text-[#0A0A0A] rounded-full px-5 py-2 font-body font-bold text-base"
        >
          {story.amount}
        </motion.span>
      </div>

      {/* Content */}
      <div className="px-8 pb-8 pt-6">
        <p className="font-body italic text-[15px] text-[#1A1A1A] leading-relaxed mb-4">
          &ldquo;{story.quote}&rdquo;
        </p>
        <p className="font-body font-semibold text-sm text-[#1A1A1A]">{story.name}</p>
        <p className="font-body text-[13px] text-[#737373]">{story.detail}</p>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  CampaignTypeCard                                                   */
/* ------------------------------------------------------------------ */
interface CampaignTypeData {
  icon: React.ElementType;
  title: string;
  description: string;
}

function CampaignTypeCard({
  type,
  index,
}: {
  type: CampaignTypeData;
  index: number;
}) {
  const Icon = type.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: easeOutExpo }}
      whileHover={{
        y: -4,
        borderColor: 'rgba(255,255,255,0.2)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
      }}
      className="bg-[rgba(255,255,255,0.08)] backdrop-blur-[16px] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 md:p-10 text-center transition-all duration-300"
      style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 + index * 0.1, ease: easeSpring }}
        className="flex justify-center mb-5"
      >
        <Icon className="w-10 h-10 text-[#FFCC00]" strokeWidth={1.5} />
      </motion.div>

      <h3 className="font-display font-semibold text-lg text-white mb-2">{type.title}</h3>
      <p className="font-body text-sm text-[rgba(255,255,255,0.6)] leading-relaxed">
        {type.description}
      </p>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  StepProcess — numbered vertical steps                              */
/* ------------------------------------------------------------------ */
interface StepData {
  number: string;
  title: string;
  body: string;
}

function StepProcess({ steps }: { steps: StepData[] }) {
  return (
    <div className="space-y-0">
      {steps.map((step, i) => (
        <motion.div
          key={step.number}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: i * 0.15, ease: easeOutExpo }}
          className="flex gap-6"
        >
          {/* Number + connector line */}
          <div className="flex flex-col items-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.15, ease: easeSpring }}
              className="font-display font-black text-[48px] text-[#FFCC00] opacity-40 leading-none"
            >
              {step.number}
            </motion.span>
            {i < steps.length - 1 && (
              <div className="w-px h-10 bg-[rgba(255,255,255,0.1)] mt-2" />
            )}
          </div>

          {/* Content */}
          <div className="pt-3">
            <h4 className="font-display font-semibold text-lg text-white mb-1">
              {step.title}
            </h4>
            <p className="font-body text-sm text-[rgba(255,255,255,0.6)] leading-relaxed max-w-[280px]">
              {step.body}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN PAGE: Campagnes                                               */
/* ------------------------------------------------------------------ */
export default function Campagnes() {
  /* Scroll to top on mount */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* Campaigns data — using user-provided mock data */
  const campaigns: CampaignData[] = [
    {
      image: '/programme-health.jpg',
      category: 'SPORT',
      title: 'Marathon pour l\'Eau',
      organiser: 'Thomas Lefranc',
      raised: 45230,
      goal: 50000,
      donors: 234,
      daysLeft: 12,
    },
    {
      image: '/programme-education.jpg',
      category: 'ANNIVERSAIRE',
      title: 'Anniversaire Solidaire de Marie',
      organiser: 'Marie Dubois',
      raised: 3400,
      goal: 5000,
      donors: 42,
      daysLeft: 30,
    },
    {
      image: '/programme-development.jpg',
      category: 'ENTREPRISE',
      title: 'Entreprise Verte: TechCorp',
      organiser: 'TechCorp SAS',
      raised: 120000,
      goal: 150000,
      donors: 89,
      daysLeft: 45,
    },
    {
      image: '/programme-security.jpg',
      category: 'ÉDUCATION',
      title: 'École pour l\'Eau',
      organiser: 'École Jules Ferry',
      raised: 8750,
      goal: 10000,
      donors: 156,
      daysLeft: 8,
    },
    {
      image: '/mission-photo-3.jpg',
      category: 'SPORT',
      title: 'Course des Héros',
      organiser: 'Association RunForWater',
      raised: 67800,
      goal: 75000,
      donors: 312,
      daysLeft: 20,
    },
    {
      image: '/programme-women.jpg',
      category: 'ÉVÉNEMENT',
      title: 'Concert Caritatif',
      organiser: 'Orchestre Solidaire',
      raised: 22100,
      goal: 30000,
      donors: 78,
      daysLeft: 5,
    },
  ];

  /* Success stories data */
  const successStories: SuccessStoryData[] = [
    {
      image: '/programme-health.jpg',
      amount: '€47 000',
      quote:
        'J\'ai couru 5 marathons en un an. Chaque kilomètre valait la peine quand j\'ai vu la photo du premier forage financé.',
      name: 'Thomas Lefranc',
      detail: '5 marathons — 847 donateurs — 3 villages équipés',
    },
    {
      image: '/programme-education.jpg',
      amount: '€12 500',
      quote:
        'Pour mes 30 ans, je ne voulais pas de cadeaux. Je voulais que 300 personnes aient accès à l\'eau potable.',
      name: 'Claire Dubois',
      detail: '1 anniversaire — 234 donateurs — 1 école équipée',
    },
    {
      image: '/programme-development.jpg',
      amount: '€85 000',
      quote:
        'Nos collaborateurs se sont mobilisés comme jamais. La solidarité d\'entreprise a un pouvoir incroyable.',
      name: 'Marie Chen, DRH EcoTech',
      detail: '12 départements — 1 204 donateurs — 5 projets financés',
    },
  ];

  /* Campaign types data */
  const campaignTypes: CampaignTypeData[] = [
    {
      icon: Gift,
      title: 'Offrez votre anniversaire',
      description:
        'Demandez des dons à la place de cadeaux. Un anniversaire, un impact durable.',
    },
    {
      icon: Trophy,
      title: 'Défiez-vous',
      description:
        'Marathon, trail, vélo — chaque kilomètre compte. Transformez votre effort en eau potable.',
    },
    {
      icon: Building2,
      title: 'Mobilisez votre entreprise',
      description: 'Team building solidaire, matching dons, événements corporate.',
    },
    {
      icon: GraduationCap,
      title: 'Engagez votre école',
      description:
        'Sensibilisez les plus jeunes et financez des projets d\'eau pour d\'autres écoles.',
    },
  ];

  /* Steps data */
  const steps: StepData[] = [
    {
      number: '01',
      title: 'Choisissez votre action',
      body: 'Marathon, anniversaire, événement — trouvez ce qui vous inspire.',
    },
    {
      number: '02',
      title: 'Personnalisez votre page',
      body: 'Ajoutez votre photo, votre histoire et votre objectif.',
    },
    {
      number: '03',
      title: 'Partagez avec votre réseau',
      body: 'Diffusez sur les réseaux sociaux, par email, ou en direct.',
    },
  ];

  const sectionPadding = 'py-[clamp(80px,10vh,140px)]';

  return (
    <main className="font-body">
      {/* ============================================================ */}
      {/* SECTION 1: Hero                                               */}
      {/* ============================================================ */}
      <section className="relative min-h-[70vh] flex items-center bg-[#0A0A0A] overflow-hidden">
        {/* Background image with Ken Burns */}
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: easeOutExpo }}
          className="absolute inset-0"
        >
          <img
            src="/hero-fallback.jpg"
            alt="Campagnes de collecte de fonds"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.85) 100%)',
            }}
          />
        </motion.div>

        {/* Hero content */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 pt-32 text-center">
          <motion.span
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0, ease: easeOutExpo }}
            className="inline-block font-body font-medium text-xs tracking-[0.15em] uppercase text-[#FFCC00] mb-4"
          >
            CAMPAGNES
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.02em] text-white mb-6"
            style={{ fontSize: 'clamp(40px, 8vw, 100px)', lineHeight: 0.9 }}
          >
            Votre campagne, notre mission
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: easeOutExpo }}
            className="font-body text-lg text-[rgba(255,255,255,0.8)] max-w-[560px] mx-auto mb-8"
          >
            Marathons, anniversaires, événements d'entreprise — chaque initiative compte. Créez votre campagne et mobilisez votre communauté pour l'eau.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: easeOutExpo }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="#"
              className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] px-9 py-4 rounded-full hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
              style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
            >
              CRÉER MA CAMPAGNE
            </Link>
            <Link
              to="#campagnes-actives"
              className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-transparent text-white border border-[rgba(255,255,255,0.3)] px-9 py-4 rounded-full hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.5)] transition-all duration-300"
            >
              VOIR LES CAMPAGNES ACTIVES
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 2: Active Campaigns Grid                              */}
      {/* ============================================================ */}
      <section id="campagnes-actives" className={`bg-[#F5F0E6] ${sectionPadding}`}>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="inline-block font-body font-medium text-xs tracking-[0.15em] uppercase text-[#00A4C6] mb-4"
          >
            CAMPAGNES EN COURS
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] mb-12"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
          >
            Ça bouge en ce moment
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campaigns.map((c, i) => (
              <CampaignCard key={c.title} campaign={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3: Create Campaign CTA                                */}
      {/* ============================================================ */}
      <section className={`bg-[#0A0A0A] ${sectionPadding}`}>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left column — text */}
            <div>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease: easeOutExpo }}
                className="inline-block font-body font-medium text-xs tracking-[0.15em] uppercase text-[#FFCC00] mb-4"
              >
                LANCER UNE CAMPAGNE
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
                className="font-display font-black uppercase tracking-[-0.01em] text-white mb-4"
                style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
              >
                Vous avez une idée? Faisons-la grandir.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
                className="font-body text-base text-[rgba(255,255,255,0.8)] max-w-[420px] mb-6"
              >
                En 3 minutes, créez votre page de collecte personnalisée. Partagez-la avec votre réseau et suivez votre impact en temps réel.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, delay: 0.3, ease: easeOutExpo }}
              >
                <Link
                  to="#"
                  className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] px-9 py-4 rounded-full hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
                >
                  CRÉER MA CAMPAGNE
                </Link>
              </motion.div>
            </div>

            {/* Right column — 3 steps */}
            <StepProcess steps={steps} />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4: Success Stories Carousel                           */}
      {/* ============================================================ */}
      <section className={`bg-[#F5F0E6] ${sectionPadding}`}>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="inline-block font-body font-medium text-xs tracking-[0.15em] uppercase text-[#00A4C6] mb-4"
          >
            HISTOIRES DE RÉUSSITE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] mb-12"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
          >
            Ils l'ont fait. Vous aussi.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {successStories.map((s, i) => (
              <SuccessStoryCard key={s.name} story={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5: Campaign Types                                     */}
      {/* ============================================================ */}
      <section className={`bg-[#0A0A0A] ${sectionPadding}`}>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="inline-block font-body font-medium text-xs tracking-[0.15em] uppercase text-[#FFCC00] mb-4"
          >
            TYPE DE CAMPAGNE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.01em] text-white mb-12"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
          >
            Comment voulez-vous vous mobiliser?
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {campaignTypes.map((t, i) => (
              <CampaignTypeCard key={t.title} type={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 6: Final CTA Banner                                    */}
      {/* ============================================================ */}
      <section className="bg-[#00A4C6] py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.01em] text-white mb-4"
            style={{ fontSize: 'clamp(32px, 5vw, 64px)', lineHeight: 1.1 }}
          >
            C'est votre tour
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
            className="font-body text-lg text-[rgba(255,255,255,0.9)] max-w-[520px] mx-auto mb-8"
          >
            Quel que soit votre réseau, votre passion ou votre budget, vous pouvez créer un impact réel et mesurable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="#"
              className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] px-9 py-4 rounded-full hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
              style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
            >
              LANCEZ VOTRE CAMPAGNE
            </Link>
            <Link
              to="/contact"
              className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-transparent text-white border border-[rgba(255,255,255,0.5)] px-9 py-4 rounded-full hover:bg-[rgba(255,255,255,0.1)] hover:border-white transition-all duration-300"
            >
              NOUS CONTACTER
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
