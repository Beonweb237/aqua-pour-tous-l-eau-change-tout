import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Droplets, ArrowRight } from 'lucide-react';

/* ─── Animation Tokens ─── */
const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number];
const easeOutQuart = [0.25, 1, 0.5, 1] as [number, number, number, number];
const easeSpring = [0.34, 1.56, 0.64, 1] as [number, number, number, number];

/* ─── Section 1: Hero ─── */
function HeroSection() {
  const [monthly, setMonthly] = useState(true);
  const [amount, setAmount] = useState<number | null>(30);
  const customAmounts = monthly ? [10, 20, 30] : [50, 100, 250];

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-fallback.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        {/* Dark overlay gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.65) 100%)',
          }}
        />
        {/* Grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 pt-20">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          {/* Left: Text Content */}
          <div className="max-w-[720px]">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: easeOutExpo }}
              className="font-body text-xs tracking-[0.15em] uppercase text-white/70 mb-4"
            >
              AQUA POUR TOUS &mdash; DEPUIS 2015
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.9, ease: easeOutExpo }}
              className="font-display font-black uppercase tracking-[-0.02em] text-white leading-[0.9]"
              style={{ fontSize: 'clamp(48px, 10vw, 120px)' }}
            >
              CHAQUE GOUTTE COMPTE
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7, ease: easeOutExpo }}
              className="font-body text-white/85 mt-6 max-w-[520px] leading-relaxed"
              style={{ fontSize: 'clamp(16px, 2vw, 20px)' }}
            >
              Nous apportons l&apos;eau potable aux communaut&eacute;s les plus
              vuln&eacute;rables. Une goutte &agrave; la fois, nous changeons des
              vies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5, ease: easeSpring }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                to="/faire-un-don"
                className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] px-9 py-4 rounded-full hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                FAIRE UN DON
              </Link>
              <Link
                to="/a-propos"
                className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-transparent text-white border border-white/30 px-9 py-4 rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300"
              >
                EN SAVOIR PLUS
              </Link>
            </motion.div>
          </div>

          {/* Right: Donation Widget */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7, ease: easeOutExpo }}
            className="w-full max-w-[380px] shrink-0"
          >
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {/* Toggle */}
              <div className="flex rounded-full bg-white/10 p-1 mb-6">
                <button
                  onClick={() => { setMonthly(true); setAmount(30); }}
                  className={
                    'flex-1 py-2 text-xs font-body font-medium rounded-full transition-all duration-300 ' +
                    (monthly
                      ? 'bg-[#FFCC00] text-[#0A0A0A]'
                      : 'text-white/60 hover:text-white')
                  }
                >
                  Mensuel
                </button>
                <button
                  onClick={() => { setMonthly(false); setAmount(50); }}
                  className={
                    'flex-1 py-2 text-xs font-body font-medium rounded-full transition-all duration-300 ' +
                    (!monthly
                      ? 'bg-[#FFCC00] text-[#0A0A0A]'
                      : 'text-white/60 hover:text-white')
                  }
                >
                  Ponctuel
                </button>
              </div>

              {/* Amount Pills */}
              <div className="flex gap-3 mb-6">
                {customAmounts.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAmount(a)}
                    className={
                      'flex-1 py-3 rounded-full text-sm font-body font-medium transition-all duration-300 ' +
                      (amount === a
                        ? 'bg-[#FFCC00] text-[#0A0A0A] border border-[#FFCC00]'
                        : 'bg-transparent text-white border border-white/20 hover:border-white/50')
                    }
                  >
                    {a}&euro;
                  </button>
                ))}
              </div>

              {/* Impact Text */}
              <p className="text-white/70 text-sm font-body text-center mb-6">
                {monthly
                  ? `${amount || 30}\u20AC/mois = eau potable pour ${((amount || 30) * 12)} personnes par an`
                  : `${amount || 50}\u20AC = eau potable pour ${Math.round((amount || 50) / 5)} personnes`}
              </p>

              <Link
                to="/faire-un-don"
                className="block w-full text-center font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] py-4 rounded-full hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
              >
                FAIRE UN DON
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll-down chevron */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="w-6 h-6 text-white/60 animate-bounce" />
      </motion.div>
    </section>
  );
}

/* ─── Section 2: Mission ─── */
function MissionSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: '#F5F0E6',
        color: '#1A1A1A',
        padding: 'clamp(80px, 12vh, 160px) 0',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="lg:w-[55%]"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
              className="font-body text-xs font-medium tracking-[0.15em] uppercase text-[#00A4C6] mb-4"
            >
              NOTRE MISSION
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
              className="font-display font-black uppercase tracking-[-0.01em] leading-[1.1]"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
            >
              L&apos;eau n&apos;est pas un privil&egrave;ge. C&apos;est un droit.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.3, ease: easeOutExpo }}
              className="font-body text-lg leading-[1.65] mt-6 max-w-[480px]"
            >
              771 millions de personnes n&apos;ont pas acc&egrave;s &agrave;
              l&apos;eau potable. C&apos;est 1 personne sur 10. Sans eau propre,
              la sant&eacute; d&eacute;cline, l&apos;&eacute;ducation
              s&apos;arr&ecirc;te, et l&apos;espoir s&apos;&eacute;teint. Nous
              croyons que chaque communaut&eacute; m&eacute;rite un avenir
              hydrat&eacute;, sain et florissant.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-6"
            >
              <Link
                to="/a-propos"
                className="inline-flex items-center gap-2 font-body font-medium text-sm text-[#00A4C6] hover:underline underline-offset-4 transition-all duration-300"
              >
                EN SAVOIR PLUS <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: Image Collage */}
          <div className="lg:w-[45%] relative h-[400px] md:h-[450px]">
            <motion.img
              src="/mission-photo-1.jpg"
              alt="Enfant buvant de l'eau potable"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
              className="absolute top-0 left-0 w-[280px] h-[350px] object-cover rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
              style={{ transform: 'rotate(2deg)' }}
            />
            <motion.img
              src="/mission-photo-2.jpg"
              alt="Mains recevant de l'eau claire"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.25, ease: easeOutExpo }}
              className="absolute top-4 right-0 w-[240px] h-[300px] object-cover rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
              style={{ transform: 'rotate(-3deg)' }}
            />
            <motion.img
              src="/mission-photo-3.jpg"
              alt="Tour d'eau et c&eacute;l&eacute;bration communautaire"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.4, ease: easeOutExpo }}
              className="absolute bottom-0 left-8 w-[200px] h-[250px] object-cover rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
              style={{ transform: 'rotate(1deg)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Section 3: Stats Carousel ─── */
const stats = [
  {
    value: '2.4M',
    numericValue: 2400000,
    label: 'Personnes ayant acc\u00E8s \u00E0 l\'eau potable',
    sub:
      'Depuis 2015, nous avons install\u00E9 plus de 12 000 points d\'eau dans 28 pays.',
    image: '/stat-clean-water.jpg',
  },
  {
    value: '890K',
    numericValue: 890000,
    label: 'Personnes avec acc\u00E8s \u00E0 l\'assainissement am\u00E9lior\u00E9',
    sub: 'Des latrines communautaires aux syst\u00E8mes de filtration domestique.',
    image: '/stat-sanitation.jpg',
  },
  {
    value: '45%',
    numericValue: 45,
    suffix: '%',
    label: 'R\u00E9duction du temps de collecte d\'eau',
    sub: 'Lib\u00E9rant des heures pour l\'\u00E9ducation, le travail et la famille.',
    image: '/stat-climate.jpg',
  },
  {
    value: '68%',
    numericValue: 68,
    suffix: '%',
    label: 'Des comit\u00E9s d\'eau dirig\u00E9s par des femmes',
    sub: 'L\'autonomisation passe par l\'acc\u00E8s et la gouvernance.',
    image: '/stat-equality.jpg',
  },
];

function AnimatedCounter({
  target,
  suffix = '',
  isVisible,
}: {
  target: number;
  suffix?: string;
  isVisible: boolean;
}) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const duration = 1500;

  const animate = useCallback(
    (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    },
    [target]
  );

  useEffect(() => {
    if (isVisible) {
      startTimeRef.current = null;
      rafRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isVisible, animate]);

  const formatNumber = (n: number) => {
    if (target >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (target >= 1000) return (n / 1000).toFixed(0) + 'K';
    return n.toString();
  };

  return (
    <span>
      {formatNumber(display)}
      {suffix}
    </span>
  );
}

function StatsCarouselSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasAnimated, setHasAnimated] = useState<boolean[]>(
    new Array(stats.length).fill(false)
  );
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      if (rect.top < viewportHeight && rect.bottom > 0) {
        const scrollProgress =
          (viewportHeight - rect.top) / (viewportHeight + rect.height);
        const newIndex = Math.min(
          stats.length - 1,
          Math.floor(scrollProgress * stats.length)
        );
        setActiveIndex(newIndex);

        setHasAnimated((prev) => {
          const next = [...prev];
          next[newIndex] = true;
          return next;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0A0A0A] text-white"
      style={{ padding: 'clamp(80px, 12vh, 160px) 0' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="font-body text-xs font-medium tracking-[0.15em] uppercase text-[#FFCC00] mb-10"
        >
          NOTRE IMPACT EN CHIFFRES
        </motion.p>

        {/* Stat Cards */}
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: easeOutExpo }}
              className="relative flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[calc(50%-12px)] snap-center rounded-2xl overflow-hidden"
            >
              {/* Background */}
              <div className="absolute inset-0">
                <img
                  src={stat.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[rgba(10,10,10,0.6)]" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-8 md:p-12 min-h-[320px] md:min-h-[380px] flex flex-col justify-end">
                <div
                  className="font-display font-black text-[#FFCC00] leading-[0.9]"
                  style={{ fontSize: 'clamp(64px, 12vw, 160px)' }}
                >
                  <AnimatedCounter
                    target={stat.numericValue}
                    suffix={stat.suffix || ''}
                    isVisible={hasAnimated[i]}
                  />
                </div>
                <p className="font-body text-lg md:text-xl text-white mt-4">
                  {stat.label}
                </p>
                <p className="font-body text-sm text-white/70 mt-2 max-w-[400px]">
                  {stat.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Indicator */}
        <div className="mt-8 flex items-center gap-4">
          <div className="flex-1 h-[2px] bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#FFCC00] rounded-full"
              animate={{
                width: `${((activeIndex + 1) / stats.length) * 100}%`,
              }}
              transition={{ duration: 0.3, ease: easeOutExpo }}
            />
          </div>
          <div className="flex gap-2">
            {stats.map((_, i) => (
              <div
                key={i}
                className={
                  'w-2 h-2 rounded-full transition-all duration-300 ' +
                  (i === activeIndex ? 'bg-[#FFCC00]' : 'bg-white/30')
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Section 4: Brand Anchor ─── */
function BrandAnchorSection() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center bg-[#0A0A0A] text-white px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: easeSpring }}
        className="mb-6"
      >
        <Droplets
          className="w-16 h-16 text-[#00A4C6] animate-float"
          strokeWidth={1.5}
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.15, ease: easeOutExpo }}
        className="font-display font-black uppercase tracking-[-0.02em] text-center leading-[0.9]"
        style={{ fontSize: 'clamp(40px, 10vw, 140px)' }}
      >
        AQUA POUR TOUS
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.35, ease: easeOutExpo }}
        className="font-body text-white/70 mt-4 text-center"
        style={{ fontSize: 'clamp(16px, 2vw, 24px)' }}
      >
        L&apos;eau change tout.
      </motion.p>
    </section>
  );
}

/* ─── Section 5: Programme Selector ─── */
const programmeTabs = [
  {
    key: 'sante',
    label: 'SANT\u00C9',
    title: 'Sant\u00E9 & Hygi\u00E8ne',
    body: "L'eau sale tue 829 000 personnes chaque ann\u00E9e. Nos programmes de sant\u00E9 et hygi\u00E8ne combinent l'acc\u00E8s \u00E0 l'eau potable avec l'\u00E9ducation sanitaire, r\u00E9duisant les maladies diarrh\u00E9iques de 47% dans nos zones d'intervention.",
    image: '/programme-health.jpg',
  },
  {
    key: 'education',
    label: '\u00C9DUCATION',
    title: '\u00C9ducation',
    body: "Quand les enfants n'ont plus \u00E0 marcher des heures pour chercher de l'eau, ils retournent \u00E0 l'\u00E9cole. Nous installons des points d'eau dans les \u00E9coles et formons les enseignants \u00E0 l'hygi\u00E8ne.",
    image: '/programme-education.jpg',
  },
  {
    key: 'femmes',
    label: 'FEMMES',
    title: 'Autonomisation des Femmes',
    body: "Dans le monde, ce sont les femmes et les filles qui collectent l'eau \u00E0 71%. En cr\u00E9ant des comit\u00E9s d'eau dirig\u00E9s par des femmes, nous redonnent du temps, du pouvoir et des opportunit\u00E9s.",
    image: '/programme-women.jpg',
  },
  {
    key: 'securite',
    label: 'S\u00C9CURIT\u00C9',
    title: 'S\u00E9curit\u00E9 Alimentaire',
    body: "L'irrigation transforme les r\u00E9coltes. Nos syst\u00E8mes d'eau agricole permettent aux communaut\u00E9s de passer de la subsistance \u00E0 l'abondance, renfor\u00E7ant la r\u00E9silience face au changement climatique.",
    image: '/programme-security.jpg',
  },
  {
    key: 'developpement',
    label: 'D\u00C9VELOPPEMENT',
    title: 'D\u00E9veloppement \u00C9conomique',
    body: "L'acc\u00E8s \u00E0 l'eau cr\u00E9e des emplois, stimule les march\u00E9s locaux et lib\u00E8re du capital humain. Chaque euro investi dans l'eau g\u00E9n\u00E8re 4 euros d'impact \u00E9conomique.",
    image: '/programme-development.jpg',
  },
];

function ProgrammeSelectorSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      className="bg-[#00A4C6] text-white"
      style={{ padding: 'clamp(80px, 12vh, 160px) 0' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="font-body text-xs font-medium tracking-[0.15em] uppercase text-white/70 mb-4"
        >
          NOS DOMAINES D&apos;ACTION
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
          className="font-display font-black uppercase tracking-[-0.01em] leading-[1.1] mb-10"
          style={{ fontSize: 'clamp(28px, 4vw, 56px)' }}
        >
          Un programme pour chaque besoin
        </motion.h2>

        {/* Tab Bar */}
        <div className="flex gap-0 border-b border-white/20 overflow-x-auto">
          {programmeTabs.map((tab, i) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(i)}
              className={
                'font-body text-sm font-medium py-4 px-4 md:px-6 whitespace-nowrap transition-all duration-300 border-b-2 ' +
                (i === activeTab
                  ? 'text-white border-white'
                  : 'text-white/50 border-transparent hover:text-white')
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: easeOutQuart }}
              className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center"
            >
              {/* Text */}
              <div className="lg:w-[60%]">
                <h3 className="font-display font-bold text-2xl md:text-[32px] mb-4">
                  {programmeTabs[activeTab].title}
                </h3>
                <p className="font-body text-base leading-[1.65] text-white/90 mb-6">
                  {programmeTabs[activeTab].body}
                </p>
                <Link
                  to={`/programmes/${programmeTabs[activeTab].key}`}
                  className="inline-flex items-center gap-2 font-body font-medium text-sm text-white hover:underline underline-offset-4 transition-all duration-300"
                >
                  D&Eacute;COUVRIR LE PROGRAMME{' '}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: easeOutExpo }}
                className="lg:w-[40%] w-full"
              >
                <img
                  src={programmeTabs[activeTab].image}
                  alt={programmeTabs[activeTab].title}
                  className="w-full rounded-xl object-cover aspect-[4/3]"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ─── Section 6: Final CTA ─── */
function CTASection() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col lg:flex-row">
      {/* Left: Text */}
      <div className="lg:w-1/2 bg-[#0A0A0A] text-white flex items-center"
        style={{ padding: 'clamp(60px, 10vh, 120px) 0' }}
      >
        <div className="px-6 md:px-12 lg:px-20 max-w-[600px]">
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="font-body text-xs font-medium tracking-[0.15em] uppercase text-[#FFCC00] mb-4"
          >
            REJOIGNEZ LE MOUVEMENT
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.12, ease: easeOutExpo }}
            className="font-display font-black uppercase tracking-[-0.01em] leading-[0.9]"
            style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
          >
            Vous pouvez changer une vie aujourd&apos;hui.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.24, ease: easeOutExpo }}
            className="font-body text-base text-white/80 leading-[1.65] mt-6 max-w-[440px]"
          >
            Chaque don, quelle que soit sa taille, nous rapproche d&apos;un
            monde o&ugrave; l&apos;eau potable est un droit universel. 100% de
            votre don finance directement des projets d&apos;eau sur le terrain.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.36, ease: easeOutExpo }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              to="/faire-un-don"
              className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] px-9 py-4 rounded-full hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
              style={{
                transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              FAIRE UN DON
            </Link>
            <Link
              to="/campagnes"
              className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-transparent text-white border border-white/30 px-9 py-4 rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              CR&Eacute;ER UNE CAMPAGNE
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Right: Image */}
      <div className="lg:w-1/2 relative min-h-[50vh] lg:min-h-0">
        <img
          src="/mission-photo-3.jpg"
          alt="C&eacute;l&eacute;bration communautaire"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient blend from left */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(to right, rgba(10,10,10,0.5) 0%, transparent 40%)',
          }}
        />
      </div>
    </section>
  );
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <div>
      <HeroSection />
      <MissionSection />
      <StatsCarouselSection />
      <BrandAnchorSection />
      <ProgrammeSelectorSection />
      <CTASection />
    </div>
  );
}
