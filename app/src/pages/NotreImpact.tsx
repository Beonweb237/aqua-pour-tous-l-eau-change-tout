import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Easing token                                                       */
/* ------------------------------------------------------------------ */
const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number];
const easeSpring = [0.34, 1.56, 0.64, 1] as [number, number, number, number];

/* ------------------------------------------------------------------ */
/*  AnimatedCounter — requestAnimationFrame-driven count-up            */
/* ------------------------------------------------------------------ */
function AnimatedCounter({
  target,
  duration = 2000,
  suffix = '',
  prefix = '',
}: {
  target: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // power2.out easing
      const eased = 1 - (1 - progress) * (1 - progress);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };
    requestAnimationFrame(tick);
  }, [inView, target, duration]);

  const formatted = count.toLocaleString('fr-FR');

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  MetricCard                                                         */
/* ------------------------------------------------------------------ */
function MetricCard({
  value,
  label,
  detail,
  suffix,
  prefix,
  index,
}: {
  value: number;
  label: string;
  detail: string;
  suffix?: string;
  prefix?: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: easeOutExpo }}
      whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
      className="bg-[rgba(255,255,255,0.08)] backdrop-blur-[16px] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 md:p-10 transition-colors"
    >
      <div className="font-display font-black text-[clamp(36px,5vw,56px)] text-[#FFCC00] leading-none tracking-tight">
        <AnimatedCounter target={value} suffix={suffix} prefix={prefix} />
      </div>
      <p className="font-body font-medium text-base text-white mt-2">{label}</p>
      <p className="font-body text-[13px] text-[#737373] mt-1">{detail}</p>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  InteractiveMap — div-based world map with pulsing project dots     */
/* ------------------------------------------------------------------ */
interface ProjectLocation {
  country: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  projects: number;
  people: number;
  status: 'active' | 'building' | 'planned' | 'completed';
}

const projectLocations: ProjectLocation[] = [
  { country: 'Burkina Faso', x: 47, y: 48, projects: 142, people: 98400, status: 'active' },
  { country: 'Mali', x: 45, y: 46, projects: 89, people: 62300, status: 'active' },
  { country: 'Niger', x: 49, y: 47, projects: 76, people: 54100, status: 'active' },
  { country: 'Madagascar', x: 60, y: 72, projects: 54, people: 38700, status: 'building' },
  { country: 'Népal', x: 72, y: 40, projects: 38, people: 29400, status: 'active' },
  { country: 'Guatemala', x: 18, y: 46, projects: 45, people: 31200, status: 'active' },
  { country: 'Inde', x: 70, y: 45, projects: 203, people: 156000, status: 'active' },
  { country: 'Bangladesh', x: 74, y: 44, projects: 67, people: 48200, status: 'building' },
  { country: 'Ouganda', x: 55, y: 52, projects: 92, people: 67800, status: 'active' },
  { country: 'Kenya', x: 58, y: 55, projects: 78, people: 52300, status: 'active' },
  { country: 'Tanzanie', x: 57, y: 58, projects: 61, people: 44500, status: 'planned' },
  { country: 'Éthiopie', x: 56, y: 50, projects: 55, people: 41200, status: 'active' },
  { country: 'Rwanda', x: 54, y: 54, projects: 34, people: 28900, status: 'completed' },
  { country: 'Sénégal', x: 42, y: 47, projects: 48, people: 35600, status: 'active' },
  { country: 'Cambodge', x: 76, y: 48, projects: 29, people: 21400, status: 'building' },
];

const statusColors = {
  active: '#2D8A4E',
  building: '#FFCC00',
  planned: '#00A4C6',
  completed: '#737373',
};

const statusLabels = {
  active: 'Projets actifs',
  building: 'Projets en construction',
  planned: 'Projets planifiés',
  completed: 'Projets achevés',
};

function InteractiveMap() {
  const [activeDot, setActiveDot] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

  const filtered = selectedStatus
    ? projectLocations.filter((l) => l.status === selectedStatus)
    : projectLocations;

  return (
    <div className="w-full max-w-[1100px] mx-auto">
      {/* Stylized world map container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: easeOutExpo }}
        className="relative w-full aspect-[2/1] bg-[#EBE3D5] rounded-2xl overflow-hidden"
      >
        {/* SVG World Map silhouette — simplified continents */}
        <svg
          viewBox="0 0 100 50"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Simplified continent shapes using paths */}
          <path
            d="M18,12 L22,10 L26,12 L28,16 L26,20 L24,24 L22,28 L20,32 L18,36 L16,40 L18,44 L20,48 L18,50 L16,48 L14,44 L12,40 L14,36 L16,32 L14,28 L12,24 L14,20 L16,16 Z"
            fill="#D4C9B8"
            opacity="0.6"
          />
          {/* North America */}
          <path
            d="M8,8 L12,6 L16,8 L18,12 L20,16 L18,20 L16,22 L14,26 L12,24 L10,20 L8,16 L6,12 Z"
            fill="#D4C9B8"
            opacity="0.6"
          />
          {/* South America */}
          <path
            d="M20,30 L24,28 L28,30 L30,34 L28,40 L26,46 L24,50 L22,46 L20,40 L18,34 Z"
            fill="#D4C9B8"
            opacity="0.6"
          />
          {/* Europe */}
          <path
            d="M44,10 L48,8 L52,10 L54,14 L52,18 L50,20 L48,18 L46,16 L44,14 L42,12 Z"
            fill="#D4C9B8"
            opacity="0.6"
          />
          {/* Africa */}
          <path
            d="M42,20 L46,18 L50,20 L52,24 L54,28 L56,32 L54,38 L52,44 L50,48 L48,46 L46,42 L44,38 L42,34 L40,30 L40,26 L41,22 Z"
            fill="#D4C9B8"
            opacity="0.6"
          />
          {/* Asia */}
          <path
            d="M54,10 L58,8 L64,10 L70,12 L76,14 L80,18 L78,24 L76,28 L74,32 L72,36 L68,38 L64,36 L60,34 L58,30 L56,26 L54,22 L52,18 L53,14 Z"
            fill="#D4C9B8"
            opacity="0.6"
          />
          {/* Australia */}
          <path
            d="M78,38 L82,36 L86,38 L88,42 L86,46 L82,48 L78,46 L76,42 Z"
            fill="#D4C9B8"
            opacity="0.6"
          />
        </svg>

        {/* Project dots */}
        {filtered.map((loc, i) => (
          <motion.button
            key={loc.country}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.4,
              delay: i * 0.05,
              ease: easeOutExpo,
            }}
            className="absolute group"
            style={{ left: `${loc.x}%`, top: `${loc.y}%`, transform: 'translate(-50%, -50%)' }}
            onClick={() => setActiveDot(activeDot === i ? null : i)}
            aria-label={`${loc.country}: ${loc.projects} projets`}
          >
            {/* Pulsing ring */}
            <span
              className="absolute inset-0 rounded-full animate-ping"
              style={{
                backgroundColor: statusColors[loc.status],
                opacity: 0.3,
                width: 24,
                height: 24,
                marginLeft: -4,
                marginTop: -4,
              }}
            />
            {/* Dot */}
            <span
              className="relative block w-4 h-4 rounded-full border-2 border-white shadow-md transition-transform group-hover:scale-150"
              style={{ backgroundColor: statusColors[loc.status] }}
            />
            {/* Tooltip */}
            {activeDot === i && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-xl shadow-lg px-4 py-3 min-w-[180px] z-10"
              >
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-4 h-4 text-[#00A4C6]" />
                  <span className="font-body font-semibold text-sm text-[#1A1A1A]">
                    {loc.country}
                  </span>
                </div>
                <p className="font-body text-xs text-[#737373]">
                  {loc.projects} projets · {loc.people.toLocaleString('fr-FR')} personnes
                </p>
                <div
                  className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45"
                />
              </motion.div>
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-6">
        {(Object.keys(statusColors) as Array<keyof typeof statusColors>).map((status) => (
          <button
            key={status}
            onClick={() => setSelectedStatus(selectedStatus === status ? null : status)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all ${
              selectedStatus === status
                ? 'bg-[#1A1A1A] text-white'
                : 'hover:bg-[rgba(0,0,0,0.05)]'
            }`}
          >
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: statusColors[status] }}
            />
            <span className="font-body text-xs text-[#737373]">{statusLabels[status]}</span>
          </button>
        ))}
      </div>

      {/* Country selector dropdown for accessibility */}
      <div className="mt-6 flex justify-center">
        <select
          className="font-body text-sm bg-white border border-[rgba(0,0,0,0.1)] rounded-lg px-4 py-2 cursor-pointer"
          onChange={(e) => {
            const idx = projectLocations.findIndex((l) => l.country === e.target.value);
            setActiveDot(idx >= 0 ? idx : null);
          }}
          value={activeDot !== null ? projectLocations[activeDot]?.country : ''}
        >
          <option value="">Sélectionner un pays</option>
          {projectLocations.map((loc) => (
            <option key={loc.country} value={loc.country}>
              {loc.country} ({loc.projects} projets)
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  FieldReport                                                        */
/* ------------------------------------------------------------------ */
interface ReportData {
  image: string;
  date: string;
  title: string;
  body: string;
  reverse?: boolean;
}

function FieldReport({ report }: { report: ReportData }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: easeOutExpo }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
        report.reverse ? 'lg:[direction:rtl]' : ''
      }`}
    >
      <motion.div
        initial={{ opacity: 0, x: report.reverse ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: easeOutExpo }}
        className={report.reverse ? 'lg:[direction:ltr]' : ''}
      >
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={report.image}
            alt={report.title}
            className="w-full aspect-[4/3] object-cover"
            loading="lazy"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: report.reverse ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.1 }}
        className={report.reverse ? 'lg:[direction:ltr]' : ''}
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2, ease: easeSpring }}
          className="inline-block bg-[#FFCC00] text-[#0A0A0A] rounded-full px-4 py-1.5 text-[11px] font-body font-semibold tracking-wide mb-4"
        >
          {report.date}
        </motion.span>
        <h3 className="font-display font-bold text-2xl text-white mb-4 leading-tight">
          {report.title}
        </h3>
        <p className="font-body text-[15px] text-[rgba(255,255,255,0.75)] leading-relaxed mb-6">
          {report.body}
        </p>
        <Link
          to="#"
          className="inline-flex items-center gap-2 font-body font-medium text-sm text-[#FFCC00] hover:gap-3 transition-all duration-300"
        >
          LIRE LE RAPPORT COMPLET
          <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  TestimonialCard                                                    */
/* ------------------------------------------------------------------ */
interface TestimonialData {
  portrait: string;
  quote: string;
  name: string;
  role: string;
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: TestimonialData;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: easeOutExpo }}
      whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(0,0,0,0.12)' }}
      className="bg-white rounded-2xl p-8 md:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.06)] relative transition-all duration-300"
      style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}
    >
      {/* Decorative quote mark */}
      <span
        className="absolute top-4 left-4 font-display font-black text-[64px] text-[#00A4C6] opacity-30 leading-none select-none"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      <motion.img
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 + index * 0.15, ease: easeSpring }}
        src={testimonial.portrait}
        alt={testimonial.name}
        className="w-20 h-20 rounded-full object-cover border-[3px] border-[#00A4C6] mb-6 relative z-10"
        loading="lazy"
      />

      <p className="font-body italic text-base text-[#1A1A1A] leading-relaxed mb-6 relative z-10">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="relative z-10">
        <p className="font-body font-semibold text-sm text-[#1A1A1A]">{testimonial.name}</p>
        <p className="font-body text-[13px] text-[#737373]">{testimonial.role}</p>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section wrapper for consistent spacing                             */
/* ------------------------------------------------------------------ */
const sectionPadding = 'py-[clamp(80px,10vh,140px)]';

/* ------------------------------------------------------------------ */
/*  MAIN PAGE: NotreImpact                                             */
/* ------------------------------------------------------------------ */
export default function NotreImpact() {
  /* Scroll to top on mount */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* Metrics data */
  const metrics = [
    { value: 2437891, label: 'Personnes avec accès à l\'eau potable', detail: 'Depuis notre création en 2015' },
    { value: 12407, label: 'Points d\'eau installés', detail: 'Dans 28 pays à travers 3 continents' },
    { value: 28, label: 'Pays d\'intervention', detail: 'Afrique, Asie, Amérique latine' },
    { value: 94, label: 'Taux de durabilité à 5 ans', detail: 'Mesuré par évaluation indépendante', suffix: '%' },
  ];

  /* Field reports data */
  const reports: ReportData[] = [
    {
      image: '/stat-clean-water.jpg',
      date: 'MARS 2025',
      title: '12 nouveaux forages dans la région du Sahel',
      body: 'Notre équipe terrain a mené des prospections géophysiques dans 15 villages, réalisant 12 forages qui desservent désormais 8 400 personnes. Les comités d\'eau locaux ont été formés à la maintenance préventive.',
    },
    {
      image: '/stat-sanitation.jpg',
      date: 'DÉCEMBRE 2024',
      title: 'Des forêts et des fontaines',
      body: 'Dans la région d\'Analamanga, nous avons construit 8 captages de sources protégés par des reboisements communautaires. 3 200 personnes bénéficient désormais d\'une eau protégée des contaminations agricoles.',
      reverse: true,
    },
    {
      image: '/stat-climate.jpg',
      date: 'SEPTEMBRE 2024',
      title: 'L\'inauguration de Jalapa',
      body: 'Le village de Jalapa a célébré l\'arrivée de l\'eau courante après 3 années de travail communautaire. 847 résidents, dont 312 enfants, ont accès à l\'eau potable à moins de 200 mètres de leur domicile.',
    },
    {
      image: '/stat-equality.jpg',
      date: 'JUIN 2024',
      title: 'L\'eau à l\'école',
      body: '14 écoles rurales du département de Quiché ont été équipées de systèmes de filtration et de fontaines. 2 800 élèves boivent désormais de l\'eau propre pendant les cours, et les absences pour maladies diarrhéiques ont chuté de 62%.',
      reverse: true,
    },
  ];

  /* Testimonials data */
  const testimonials: TestimonialData[] = [
    {
      portrait: '/impact-testimonial-1.jpg',
      quote: 'Avant, je passais 4 heures par jour à chercher de l\'eau. Aujourd\'hui, je dirige le comité d\'eau de notre village. L\'eau m\'a donné un avenir.',
      name: 'Mariam Doucouré',
      role: 'Présidente du comité d\'eau, Kaya, Burkina Faso',
    },
    {
      portrait: '/mission-photo-2.jpg',
      quote: 'Les absences ont chuté de moitié depuis l\'installation de la fontaine. Les enfants sont plus concentrés, plus heureux. L\'eau a transformé notre école.',
      name: 'Prof. Carlos Mendez',
      role: 'Directeur de l\'école primaire, San Marcos, Guatemala',
    },
    {
      portrait: '/mission-photo-1.jpg',
      quote: 'Je n\'avais jamais bu d\'eau propre de ma vie. Quand j\'ai goûté l\'eau de la nouvelle pompe, j\'ai pleuré de joie.',
      name: 'Anjali Sharma',
      role: 'Élève, 11 ans, Analamanga, Madagascar',
    },
  ];

  return (
    <main className="font-body">
      {/* ============================================================ */}
      {/* SECTION 1: Hero                                               */}
      {/* ============================================================ */}
      <section className="relative min-h-[70vh] flex items-end bg-[#0A0A0A] overflow-hidden">
        {/* Background image with Ken Burns */}
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: easeOutExpo }}
          className="absolute inset-0"
        >
          <img
            src="/impact-hero.jpg"
            alt="Projet d'eau accompli au coucher du soleil"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.85) 100%)',
            }}
          />
        </motion.div>

        {/* Hero content */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-20">
          <motion.span
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0, ease: easeOutExpo }}
            className="inline-block font-body font-medium text-xs tracking-[0.15em] uppercase text-[#FFCC00] mb-4"
          >
            NOTRE IMPACT
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.02em] text-white mb-6"
            style={{ fontSize: 'clamp(40px, 8vw, 100px)', lineHeight: 0.9 }}
          >
            Chaque Chiffre, une Vie
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: easeOutExpo }}
            className="font-body text-lg text-[rgba(255,255,255,0.8)] max-w-[560px]"
          >
            Nous croyons en la transparence totale. Chaque projet, chaque euro, chaque goutte est tracée et partagée.
          </motion.p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 2: Impact Dashboard — Key Metrics                     */}
      {/* ============================================================ */}
      <section className={`bg-[#0A0A0A] ${sectionPadding}`}>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((m, i) => (
              <MetricCard
                key={m.label}
                value={m.value}
                label={m.label}
                detail={m.detail}
                suffix={m.suffix ?? ''}
                prefix={(m as any).prefix ?? ''}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3: Interactive Map                                    */}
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
            CARTE DES PROJETS
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] mb-12"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
          >
            28 pays, des milliers de vies transformées
          </motion.h2>

          <InteractiveMap />
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4: Field Reports                                       */}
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
            RAPPORTS DE TERRAIN
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.01em] text-white mb-16"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
          >
            Des histoires écrites par l'eau
          </motion.h2>

          <div className="space-y-20">
            {reports.map((report) => (
              <FieldReport key={report.date} report={report} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5: Testimonials                                        */}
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
            TÉMOIGNAGES
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] mb-12"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
          >
            Leurs voix, notre motivation
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 6: CTA Banner                                          */}
      {/* ============================================================ */}
      <section className="bg-[#00A4C6] py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.01em] text-white mb-4"
            style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.1 }}
          >
            Ajoutez votre goutte à l'océan
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
            className="font-body text-lg text-[rgba(255,255,255,0.9)] max-w-[480px] mx-auto mb-8"
          >
            Chaque contribution compte. Ensemble, construisons un monde où personne n'a soif.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
          >
            <Link
              to="/faire-un-don"
              className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] px-9 py-4 rounded-full hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
              style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
            >
              FAIRE UN DON MAINTENANT
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
