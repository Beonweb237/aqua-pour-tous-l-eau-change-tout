import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number];
const easeSpring = [0.34, 1.56, 0.64, 1] as [number, number, number, number];

/* ─── Archive data ─── */
const archiveItems = [
  {
    image: '/mission-photo-1.jpg',
    category: 'PORTRAIT',
    title: 'Mariam, la femme qui dirige l\'eau de son village',
    meta: '10 f\u00E9vrier 2025 \u2014 7 min',
  },
  {
    image: '/impact-report-q4.jpg',
    category: 'RAPPORT TERRAIN',
    title: 'Guatemala : l\'eau \u00E0 l\'\u00E9cole change tout',
    meta: '22 janvier 2025 \u2014 4 min',
  },
  {
    image: '/programme-women.jpg',
    category: 'INNOVATION',
    title: 'Les comit\u00E9s d\'eau f\u00E9minins : un mod\u00E8le qui fait ses preuves',
    meta: '15 janvier 2025 \u2014 6 min',
  },
  {
    image: '/programme-education.jpg',
    category: '\u00C9V\u00C9NEMENT',
    title: 'Retour sur la Journ\u00E9e Mondiale de l\'Eau 2024 \u00E0 Paris',
    meta: '28 mars 2024 \u2014 3 min',
  },
  {
    image: '/programme-health.jpg',
    category: 'RAPPORT TERRAIN',
    title: 'Comment l\'hygi\u00E8ne des mains r\u00E9duit la mortalit\u00E9 infantile de 47%',
    meta: '10 mars 2024 \u2014 5 min',
  },
  {
    image: '/stat-climate.jpg',
    category: 'INNOVATION',
    title: 'L\'irrigation durable face au changement climatique',
    meta: '22 f\u00E9vrier 2024 \u2014 8 min',
  },
];

const filterTabs = ['Tout', 'Rapports terrain', 'Portraits', 'Innovation', '\u00C9v\u00E9nements'];

/* ─── Archive Card ─── */
function ArchiveCard({
  image,
  category,
  title,
  meta,
}: {
  image: string;
  category: string;
  title: string;
  meta: string;
}) {
  return (
    <motion.article
      className="group bg-white rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] cursor-pointer"
      whileHover={{ y: -6, boxShadow: '0 12px 36px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.35, ease: easeOutExpo }}
    >
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="px-5 pt-4 pb-6">
        <p className="text-[11px] font-semibold tracking-[0.05em] text-[#00A4C6] font-body uppercase">
          {category}
        </p>
        <h3 className="mt-2 font-display font-semibold text-[16px] text-[#1A1A1A] leading-snug">
          {title}
        </h3>
        <p className="mt-2 text-[12px] text-[#737373] font-body">{meta}</p>
      </div>
    </motion.article>
  );
}

/* ─── Main Newsletter Page ─── */
export default function Newsletter() {
  const [activeFilter, setActiveFilter] = useState('Tout');
  const [formData, setFormData] = useState({
    prenom: '',
    email: '',
    frequence: '',
  });
  const [consent, setConsent] = useState(false);

  const filteredItems =
    activeFilter === 'Tout'
      ? archiveItems
      : archiveItems.filter(
          (item) =>
            item.category.toLowerCase() ===
            (activeFilter === 'Rapports terrain'
              ? 'rapport terrain'
              : activeFilter.toLowerCase())
        );

  const inputBase =
    'w-full border border-[rgba(0,0,0,0.15)] rounded-[10px] px-4 py-[14px] text-[15px] font-body bg-white text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#00A4C6] focus:ring-[3px] focus:ring-[rgba(0,164,198,0.15)] transition-all duration-200';

  return (
    <div className="font-body">
      {/* ════════ Section 1: Hero ════════ */}
      <section className="relative min-h-[60vh] flex items-end pb-16 md:pb-20 pt-32 px-6 md:px-12 lg:px-20 overflow-hidden">
        {/* Background image with dark overlay */}
        <div className="absolute inset-0 z-0">
          <motion.img
            src="/newsletter-hero.jpg"
            alt="Newsletter hero"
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
            NEWSLETTER
          </motion.p>
          <motion.h1
            className="font-display font-black uppercase tracking-[-0.02em] text-white mt-4 max-w-[800px]"
            style={{ fontSize: 'clamp(36px, 7vw, 88px)', lineHeight: 0.9 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.12 }}
          >
            Des histoires qui changent des vies
          </motion.h1>
          <motion.p
            className="mt-6 text-[18px] text-white/80 font-body max-w-[560px]"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.24 }}
          >
            Chaque trimestre, nous partageons les histoires de terrain, les portraits de
            communaut&eacute;s et les donn&eacute;es d&apos;impact de nos projets.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.36 }}
          >
            <a
              href="#subscribe"
              className="inline-block mt-6 bg-[#FFCC00] text-[#0A0A0A] font-semibold text-[12px] tracking-[0.05em] uppercase rounded-full py-4 px-9 hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
            >
              S&apos;ABONNER GRATUITEMENT
            </a>
          </motion.div>
        </div>
      </section>

      {/* ════════ Section 2: Subscription Form ════════ */}
      <section
        id="subscribe"
        className="bg-[#F5F0E6] py-[clamp(60px,8vh,100px)] px-6 md:px-12 lg:px-20"
      >
        <motion.div
          className="max-w-[640px] mx-auto bg-white rounded-2xl p-8 md:p-12 shadow-[0_4px_32px_rgba(0,0,0,0.06)]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeOutExpo }}
        >
          <h2
            className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] text-center"
            style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}
          >
            Abonnez-vous &agrave; notre newsletter
          </h2>
          <p className="mt-3 text-[16px] text-[#737373] font-body text-center max-w-[480px] mx-auto">
            Recevez nos histoires de terrain, nos rapports d&apos;impact et nos invitations
            &eacute;v&eacute;nementielles directement dans votre bo&icirc;te mail.
          </p>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <label className="block text-[13px] font-medium text-[#737373] mb-1.5 font-body">
                Pr&eacute;nom
              </label>
              <input
                type="text"
                value={formData.prenom}
                onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                placeholder="Votre pr&eacute;nom"
                className={inputBase}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.26 }}
            >
              <label className="block text-[13px] font-medium text-[#737373] mb-1.5 font-body">
                Email *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="votre@email.com"
                className={inputBase}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.32 }}
            >
              <label className="block text-[13px] font-medium text-[#737373] mb-1.5 font-body">
                Fr&eacute;quence
              </label>
              <select
                value={formData.frequence}
                onChange={(e) => setFormData({ ...formData, frequence: e.target.value })}
                className={inputBase}
              >
                <option value="">S&eacute;lectionnez une fr&eacute;quence</option>
                <option value="monthly">Tous les mois</option>
                <option value="quarterly">Une fois par trimestre</option>
              </select>
            </motion.div>

            <motion.label
              className="flex items-start gap-3 cursor-pointer pt-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.38 }}
            >
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-[rgba(0,0,0,0.15)] text-[#00A4C6] focus:ring-[#00A4C6]"
              />
              <span className="text-[13px] text-[#737373] font-body leading-relaxed">
                J&apos;accepte de recevoir les communications d&apos;Aqua Pour Tous et je peux me
                d&eacute;sabonner &agrave; tout moment.
              </span>
            </motion.label>

            <motion.button
              type="submit"
              className="w-full bg-[#FFCC00] text-[#0A0A0A] font-bold text-[12px] tracking-[0.05em] uppercase rounded-full py-4 px-9 hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300 mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.44 }}
            >
              S&apos;ABONNER
            </motion.button>
          </form>
        </motion.div>
      </section>

      {/* ════════ Section 3: Featured Stories ════════ */}
      <section className="bg-[#0A0A0A] py-[clamp(80px,10vh,140px)] px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto">
          <motion.p
            className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#FFCC00] font-body"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            HISTOIRES R&Eacute;CENTES
          </motion.p>
          <motion.h2
            className="font-display font-black uppercase tracking-[-0.01em] text-white mt-2"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
          >
            Nos derni&egrave;res histoires de terrain
          </motion.h2>

          {/* Magazine grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 mt-12">
            {/* Featured large article (left) */}
            <motion.article
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, ease: easeOutExpo }}
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src="/impact-report-q3.jpg"
                  alt="Inauguration de Jalapa"
                  className="w-full aspect-[4/3] object-cover"
                />
                <motion.span
                  className="absolute bottom-4 left-4 bg-[#FFCC00] text-[#0A0A0A] text-[11px] font-semibold tracking-wide uppercase rounded-full px-4 py-1.5 font-body"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3, ease: easeSpring }}
                >
                  C&Eacute;L&Eacute;BRATION
                </motion.span>
              </div>
              <h3 className="mt-5 font-display font-bold text-[28px] text-white leading-tight">
                L&apos;inauguration de Jalapa : 3 ans de travail, 847 vies transform&eacute;es
              </h3>
              <p className="mt-3 text-[15px] text-white/70 font-body leading-[1.65]">
                Le village de Jalapa au N&eacute;pal a c&eacute;l&eacute;br&eacute; l&apos;arriv&eacute;e de l&apos;eau courante.
                Retour sur un projet qui a mobilis&eacute; toute une communaut&eacute;.
              </p>
              <p className="mt-3 text-[12px] text-[#A3A3A3] font-body">
                15 mars 2025 &mdash; 6 min de lecture
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 mt-4 text-[#FFCC00] font-semibold text-[14px] font-body hover:underline"
              >
                LIRE L&apos;ARTICLE <ArrowRight className="w-4 h-4" />
              </a>
            </motion.article>

            {/* Two smaller articles (right, stacked) */}
            <div className="flex flex-col gap-8">
              <motion.article
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.15, ease: easeOutExpo }}
              >
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src="/impact-report-q1.jpg"
                    alt="Burkina Faso"
                    className="w-full aspect-video object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#00A4C6] text-white text-[11px] font-semibold tracking-wide uppercase rounded-full px-3 py-1 font-body">
                    RAPPORT TERRAIN
                  </span>
                </div>
                <h3 className="mt-4 font-display font-semibold text-[18px] text-white leading-snug">
                  Burkina Faso : 12 nouveaux forages dans le Sahel
                </h3>
                <p className="mt-2 text-[12px] text-[#A3A3A3] font-body">
                  12 mars 2025 &mdash; 4 min
                </p>
              </motion.article>

              <motion.article
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.3, ease: easeOutExpo }}
              >
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src="/impact-report-q2.jpg"
                    alt="Madagascar"
                    className="w-full aspect-video object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-white/15 text-white text-[11px] font-semibold tracking-wide uppercase rounded-full px-3 py-1 font-body">
                    INNOVATION
                  </span>
                </div>
                <h3 className="mt-4 font-display font-semibold text-[18px] text-white leading-snug">
                  Madagascar : quand les for&ecirc;ts prot&egrave;gent les fontaines
                </h3>
                <p className="mt-2 text-[12px] text-[#A3A3A3] font-body">
                  28 f&eacute;vrier 2025 &mdash; 5 min
                </p>
              </motion.article>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ Section 4: Archive Grid ════════ */}
      <section className="bg-[#F5F0E6] py-[clamp(80px,10vh,140px)] px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto">
          <motion.p
            className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#00A4C6] font-body"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: easeOutExpo }}
          >
            ARCHIVES
          </motion.p>
          <motion.h2
            className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] mt-2"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05, ease: easeOutExpo }}
          >
            Toutes nos histoires
          </motion.h2>

          {/* Filter tabs */}
          <motion.div
            className="flex flex-wrap gap-2 mt-8 mb-10"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1, ease: easeOutExpo }}
          >
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={
                  'px-5 py-2 rounded-full text-[14px] font-medium font-body transition-all duration-300 ' +
                  (activeFilter === tab
                    ? 'bg-[#0A0A0A] text-white'
                    : 'bg-transparent border border-[rgba(0,0,0,0.15)] text-[#737373] hover:text-[#1A1A1A] hover:border-[rgba(0,0,0,0.3)]')
                }
              >
                {tab}
              </button>
            ))}
          </motion.div>

          {/* Archive grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            layout
          >
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: easeOutExpo,
                }}
              >
                <ArchiveCard
                  image={item.image}
                  category={item.category}
                  title={item.title}
                  meta={item.meta}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════ Section 5: CTA Banner ════════ */}
      <section className="bg-[#00A4C6] py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            <h2
              className="font-display font-black uppercase text-white tracking-[-0.01em]"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
            >
              Vous avez une histoire &agrave; partager ?
            </h2>
            <p className="mt-4 text-[16px] text-white/90 font-body max-w-[480px]">
              Vous &ecirc;tes b&eacute;n&eacute;vole, donateur, ou b&eacute;n&eacute;ficiaire d&apos;un projet ?
              Racontez-nous votre exp&eacute;rience et nous la partagerons avec notre communaut&eacute;.
            </p>
          </motion.div>

          <motion.div
            className="lg:text-right"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15, ease: easeOutExpo }}
          >
            <a
              href="/contact"
              className="inline-block bg-[#FFCC00] text-[#0A0A0A] font-semibold text-[12px] tracking-[0.05em] uppercase rounded-full py-4 px-9 hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
            >
              PARTAGER MON HISTOIRE
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
