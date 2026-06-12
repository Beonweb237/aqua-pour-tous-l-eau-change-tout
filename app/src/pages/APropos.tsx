import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  Droplets,
  Hammer,
  MapPin,
  ArrowRight,
  Users,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Easing token                                                       */
/* ------------------------------------------------------------------ */
const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number];
const easeSpring = [0.34, 1.56, 0.64, 1] as [number, number, number, number];

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */
function useScrollReveal(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: threshold });
  return { ref, inView };
}

/* ------------------------------------------------------------------ */
/*  Section 1 — Hero                                                   */
/* ------------------------------------------------------------------ */
function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-end overflow-hidden bg-[#0A0A0A]">
      {/* Background image with Ken Burns */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: easeOutExpo }}
        className="absolute inset-0"
      >
        <img
          src="/about-hero.jpg"
          alt=""
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.8) 100%)',
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-20">
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: easeOutExpo }}
          className="font-body font-medium text-xs tracking-[0.15em] uppercase text-[#FFCC00] mb-4"
        >
          {'\u00C0'} PROPOS
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: easeOutExpo }}
          className="font-display font-black uppercase text-white max-w-[800px]"
          style={{
            fontSize: 'clamp(36px, 7vw, 88px)',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
          }}
        >
          Notre histoire commence par une promesse
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: easeOutExpo }}
          className="font-body text-lg mt-6 max-w-[560px]"
          style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.7 }}
        >
          En 2015, trois amis convaincus que l&apos;eau est un droit humain
          fondamental ont cr{'\u00E9'}e Aqua Pour Tous. Depuis, nous n&apos;avons
          jamais d{'\u00E9'}vi{'\u00E9'} de notre mission.
        </motion.p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 2 — Mission & Vision                                       */
/* ------------------------------------------------------------------ */
function MissionSection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section
      ref={ref}
      className="bg-[#F5F0E6]"
      style={{ padding: 'clamp(80px, 10vh, 140px) 0' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: easeOutExpo }}
              className="font-body font-medium text-xs tracking-[0.15em] uppercase text-[#00A4C6] mb-4"
            >
              NOTRE MISSION
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
              className="font-display font-black uppercase text-[#1A1A1A]"
              style={{
                fontSize: 'clamp(24px, 3vw, 40px)',
                lineHeight: 1.15,
                letterSpacing: '-0.01em',
              }}
            >
              Un monde o{'\u00F9'} l&apos;eau potable n&apos;est pas un privil{'\u00E8'}ge
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
              className="font-body text-base mt-6 text-[#1A1A1A]"
              style={{ lineHeight: 1.7 }}
            >
              Aqua Pour Tous est une organisation humanitaire d{'\u00E9'}di{'\u00E9'}e
              {'\u00E0'} l&apos;acc{'\u00E8'}s universel {'\u00E0'} l&apos;eau potable. Nous
              concevons, finan{'\u00E7'}ons et accompagnons des projets
              d&apos;infrastructure hydraulique dans les communaut{'\u00E9'}s les plus
              vuln{'\u00E9'}rables, avec une approche centr{'\u00E9'}e sur la durabilit{'\u00E9'}
              et l&apos;autonomisation locale.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3, ease: easeOutExpo }}
              className="font-body text-base mt-4 text-[#737373]"
              style={{ lineHeight: 1.7 }}
            >
              Notre vision est simple : un monde o{'\u00F9'} personne n&apos;a {'\u00E0'}
              choisir entre soif et sant{'\u00E9'}. D&apos;ici 2035, nous visons {'\u00E0'}
              apporter l&apos;eau potable {'\u00E0'} 10 millions de personnes
              suppl{'\u00E9'}mentaires, tout en renfor{'\u00E7'}ant la r{'\u00E9'}silience
              climatique des communaut{'\u00E9'}s que nous servons.
            </motion.p>
          </div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: easeOutExpo }}
            className="relative"
          >
            <img
              src="/about-mission.jpg"
              alt="Mission d'Aqua Pour Tous"
              className="w-full rounded-xl object-cover"
              style={{
                aspectRatio: '3/2',
                boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/stat-clean-water.jpg';
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 3 — 100% Model                                             */
/* ------------------------------------------------------------------ */
function Model100Section() {
  const { ref, inView } = useScrollReveal();

  const steps = [
    {
      icon: Droplets,
      title: 'Votre don',
      body: "Vous faites un don ponctuel ou mensuel. 100% finance des projets d'eau.",
      iconColor: '#00A4C6',
    },
    {
      icon: Hammer,
      title: 'Nous construisons',
      body: 'Notre \u00E9quipe terrain r\u00E9alise le projet avec des partenaires locaux. Chaque \u00E9tape est document\u00E9e.',
      iconColor: '#FFCC00',
    },
    {
      icon: MapPin,
      title: 'Vous suivez',
      body: 'Recevez des photos GPS, des rapports et des mises \u00E0 jour sur le projet que vous avez financ\u00E9.',
      iconColor: '#00A4C6',
    },
  ];

  return (
    <section
      ref={ref}
      className="bg-[#0A0A0A]"
      style={{ padding: 'clamp(80px, 10vh, 140px) 0' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="font-body font-medium text-xs tracking-[0.15em] uppercase text-[#FFCC00] text-center mb-4"
        >
          NOTRE MOD{'\u00C8'}LE
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: easeOutExpo }}
          className="font-display font-black uppercase text-white text-center"
          style={{
            fontSize: 'clamp(32px, 5vw, 72px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
          }}
        >
          100% de votre don va sur le terrain
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: easeOutExpo }}
          className="font-body text-lg text-center max-w-[600px] mx-auto mt-4"
          style={{ color: 'rgba(255,255,255,0.7)' }}
        >
          Nous s{'\u00E9'}parons strictement les dons pour les projets et les fonds
          de fonctionnement. Vous choisissez o{'\u00F9'} va votre argent.
        </motion.p>

        {/* Flow diagram */}
        <div className="mt-16 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-4">
          {steps.map((step, i) => (
            <div key={step.title} className="flex items-center gap-4">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.3 + i * 0.2,
                  ease: easeOutExpo,
                }}
                className="w-full lg:w-[280px] rounded-2xl p-8 lg:p-10 text-center"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.4 + i * 0.2,
                    ease: easeSpring,
                  }}
                  className="flex justify-center mb-4"
                >
                  <step.icon
                    className="w-12 h-12"
                    style={{ color: step.iconColor }}
                    strokeWidth={1.5}
                  />
                </motion.div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  {step.title}
                </h3>
                <p
                  className="font-body text-sm"
                  style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}
                >
                  {step.body}
                </p>
              </motion.div>

              {/* Arrow between blocks */}
              {i < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.45 + i * 0.2 }}
                  className="hidden lg:block"
                >
                  <ArrowRight
                    className="w-8 h-8 text-[#FFCC00]"
                    strokeWidth={2}
                  />
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Transparency badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.9, ease: easeOutExpo }}
          className="text-center mt-12"
        >
          <p className="font-body font-semibold text-sm text-[#FFCC00] tracking-[0.05em]">
            100% transparent, 100% tra{'\u00E7'}able
          </p>
          <p className="font-body text-[13px] text-[#737373] mt-1">
            Audit{'\u00E9'} annuellement par Deloitte
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 4 — Team                                                   */
/* ------------------------------------------------------------------ */
const teamMembers = [
  {
    name: 'Dr. Amara Okafor',
    role: 'Directrice Ex\u00E9cutive',
    bio: 'Ancienne chercheuse en hydrologie, Amara a dirig\u00E9 des projets\u2019eau dans 15 pays avant de fonder Aqua Pour Tous.',
    initial: 'AO',
    gradient: 'linear-gradient(135deg, #00A4C6 0%, #007A99 100%)',
  },
  {
    name: 'Marcus Tremblay',
    role: 'Directeur des Op\u00E9rations',
    bio: 'Expert en gestion de projets humanitaires, Marcus coordonne nos \u00E9quipes terrain sur 3 continents.',
    initial: 'MT',
    gradient: 'linear-gradient(135deg, #FFCC00 0%, #FFB800 100%)',
  },
  {
    name: 'Leila Hassan',
    role: 'Directrice des Programmes',
    bio: 'Sp\u00E9cialiste du d\u00E9veloppement communautaire, Leila con\u00E7oit nos programmes\u2019autonomisation f\u00E9minine.',
    initial: 'LH',
    gradient: 'linear-gradient(135deg, #2D8A4E 0%, #1E6B3A 100%)',
  },
  {
    name: 'Jean-Pierre Moreau',
    role: 'Directeur Financier',
    bio: 'Ancien auditeur chez PwC, JP garantit la transparence totale de nos finances et nos partenariats.',
    initial: 'JP',
    gradient: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
  },
];

function TeamSection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section
      ref={ref}
      className="bg-[#F5F0E6]"
      style={{ padding: 'clamp(80px, 10vh, 140px) 0' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="font-body font-medium text-xs tracking-[0.15em] uppercase text-[#00A4C6] mb-4"
        >
          NOTRE {'\u00C9'}QUIPE
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
          className="font-display font-black uppercase text-[#1A1A1A] mb-12"
          style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          }}
        >
          Les visages derri{'\u00E8'}re la mission
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.1,
                ease: easeOutExpo,
              }}
              whileHover={{
                y: -6,
                boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
              }}
              className="bg-white rounded-xl p-6 transition-colors duration-300"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              {/* Portrait placeholder with gradient */}
              <div
                className="w-full rounded-xl overflow-hidden mb-4 flex items-center justify-center"
                style={{
                  aspectRatio: '3/4',
                  background: member.gradient,
                }}
              >
                <motion.div
                  initial={{ scale: 1.05 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                  className="flex flex-col items-center justify-center"
                >
                  <Users className="w-12 h-12 text-white/40 mb-2" strokeWidth={1.5} />
                  <span className="font-display font-black text-3xl text-white/60">
                    {member.initial}
                  </span>
                </motion.div>
              </div>
              <h3 className="font-display font-bold text-lg text-[#1A1A1A]">
                {member.name}
              </h3>
              <p className="font-body font-medium text-sm text-[#00A4C6]">
                {member.role}
              </p>
              <p
                className="font-body text-[13px] text-[#737373] mt-2"
                style={{ lineHeight: 1.6 }}
              >
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 5 — Partners                                               */
/* ------------------------------------------------------------------ */
const partners = [
  { name: 'UNICEF', abbr: 'UNICEF' },
  { name: 'Water.org', abbr: 'WATER.ORG' },
  { name: 'M\u00E9decins Sans Fronti\u00E8res', abbr: 'MSF' },
  { name: 'FAO', abbr: 'FAO' },
  { name: 'Croix-Rouge', abbr: 'CROIX-ROUGE' },
  { name: 'Oxfam', abbr: 'OXFAM' },
];

function PartnersSection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section
      ref={ref}
      className="bg-[#0A0A0A]"
      style={{ padding: 'clamp(60px, 8vh, 100px) 0' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="font-body font-medium text-xs tracking-[0.15em] uppercase text-[#FFCC00] text-center mb-4"
        >
          NOS PARTENAIRES
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
          className="font-display font-black uppercase text-white text-center mb-12"
          style={{
            fontSize: 'clamp(24px, 3vw, 40px)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          }}
        >
          Ensemble, allons plus loin
        </motion.h2>

        <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-16">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 0.6, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.2 + i * 0.1,
                ease: easeOutExpo,
              }}
              whileHover={{ opacity: 1 }}
              className="group cursor-pointer transition-all duration-400"
            >
              <span
                className="font-display font-black text-xl lg:text-2xl text-white tracking-wider"
                style={{
                  filter: 'grayscale(100%) brightness(200%)',
                  transition: 'filter 0.4s ease',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLSpanElement).style.filter =
                    'grayscale(0%) brightness(100%)';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLSpanElement).style.filter =
                    'grayscale(100%) brightness(200%)';
                }}
              >
                {partner.abbr}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 6 — Timeline                                               */
/* ------------------------------------------------------------------ */
const timelineEvents = [
  {
    year: '2015',
    title: "Naissance d'Aqua Pour Tous",
    body: 'Trois amis, une conviction :\u2019eau est un droit. Premier projet au Burkina Faso.',
  },
  {
    year: '2017',
    title: '100 000 personnes servies',
    body: "Expansion en Afrique de\u2019Est. Lancement du programme\u2019autonomisation des femmes.",
  },
  {
    year: '2019',
    title: 'Mod\u00E8le 100% transparent',
    body: 'S\u00E9paration des fonds de projets et de fonctionnement. Premier audit public par Deloitte.',
  },
  {
    year: '2021',
    title: '1 million de vies transform\u00E9es',
    body: "Arriv\u00E9e en Asie du Sud-Est et en Am\u00E9rique latine. 5 000 projets r\u00E9alis\u00E9s.",
  },
  {
    year: '2023',
    title: 'Technologie & Eau',
    body: "Lancement de\u2019application de suivi GPS des projets. Partenariat avec Water.org.",
  },
  {
    year: '2025',
    title: '2.4 millions et nous continuons',
    body: '12 407 projets dans 28 pays. Objectif 2035 : 10 millions de personnes suppl\u00E9mentaires.',
  },
];

function TimelineSection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section
      ref={ref}
      className="bg-[#F5F0E6]"
      style={{ padding: 'clamp(80px, 10vh, 140px) 0' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="font-body font-medium text-xs tracking-[0.15em] uppercase text-[#00A4C6] mb-4"
        >
          CHRONOLOGIE
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
          className="font-display font-black uppercase text-[#1A1A1A] mb-16"
          style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          }}
        >
          10 ans d&apos;impact
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
            style={{ background: 'rgba(0,164,198,0.3)' }}
          />

          <div className="space-y-12">
            {timelineEvents.map((event, i) => (
              <motion.div
                key={event.year}
                initial={{
                  opacity: 0,
                  x: i % 2 === 0 ? -30 : 30,
                }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.2 + i * 0.15,
                  ease: easeOutExpo,
                }}
                className={`relative flex items-start gap-8 lg:gap-0 ${
                  i % 2 === 0
                    ? 'lg:flex-row'
                    : 'lg:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{
                    duration: 0.4,
                    delay: 0.3 + i * 0.15,
                    ease: easeSpring,
                  }}
                  className="absolute left-6 lg:left-1/2 w-3 h-3 rounded-full -translate-x-1/2 mt-1.5"
                  style={{
                    background: '#00A4C6',
                    border: '3px solid #F5F0E6',
                  }}
                />

                {/* Content */}
                <div
                  className={`pl-12 lg:pl-0 lg:w-1/2 ${
                    i % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'
                  }`}
                >
                  <span className="font-display font-black text-2xl text-[#00A4C6]">
                    {event.year}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#1A1A1A] mt-1">
                    {event.title}
                  </h3>
                  <p
                    className="font-body text-sm text-[#737373] mt-1"
                    style={{ lineHeight: 1.6 }}
                  >
                    {event.body}
                  </p>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden lg:block lg:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 7 — CTA Banner                                             */
/* ------------------------------------------------------------------ */
function CTASection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section
      ref={ref}
      className="bg-[#0A0A0A]"
      style={{ padding: '80px 0' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="font-display font-black uppercase text-white"
          style={{
            fontSize: 'clamp(28px, 4vw, 56px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
          }}
        >
          Rejoignez l&apos;aventure Aqua Pour Tous
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
          className="font-body text-lg mt-4 max-w-[520px] mx-auto"
          style={{ color: 'rgba(255,255,255,0.8)' }}
        >
          Que vous soyez donateur, b{'\u00E9'}n{'\u00E9'}vole, partenaire ou
          ambassadeur, il y a une place pour vous dans notre mission.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/faire-un-don"
            className="font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] px-9 py-4 rounded-full hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
            style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
          >
            FAIRE UN DON
          </Link>
          <Link
            to="/contact"
            className="font-body text-xs font-semibold tracking-[0.05em] uppercase text-white px-9 py-4 rounded-full transition-all duration-300 hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.5)]"
            style={{
              border: '1px solid rgba(255,255,255,0.3)',
              transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            NOUS CONTACTER
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Page Component                                                */
/* ------------------------------------------------------------------ */
export default function APropos() {
  return (
    <div>
      <HeroSection />
      <MissionSection />
      <Model100Section />
      <TeamSection />
      <PartnersSection />
      <TimelineSection />
      <CTASection />
    </div>
  );
}
