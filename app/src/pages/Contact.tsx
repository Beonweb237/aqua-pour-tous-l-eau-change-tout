import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Instagram,
  Linkedin,
  Youtube,
  Send,
} from 'lucide-react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number];

/* ─── FAQ data ─── */
const faqItems = [
  {
    q: 'O\u00F9 va mon don ?',
    a: "100% de votre don finance directement des projets d'eau potable sur le terrain : forages, pompes, syst\u00E8mes de filtration et formation des communaut\u00E9s. Nos frais de fonctionnement sont couverts par des donateurs institutionnels d\u00E9di\u00E9s.",
  },
  {
    q: 'Comment puis-je \u00EAtre s\u00FBr que mon don est bien utilis\u00E9 ?',
    a: "Chaque projet est g\u00E9olocalis\u00E9 et document\u00E9 avec photos. Vous recevez des mises \u00E0 jour par email et pouvez consulter notre tableau de bord public en temps r\u00E9el. Nos comptes sont audit\u00E9s annuellement par Deloitte.",
  },
  {
    q: 'Mon don est-il d\u00E9ductible des imp\u00F4ts ?',
    a: "Oui, les dons \u00E0 Aqua Pour Tous sont d\u00E9ductibles \u00E0 hauteur de 66% de votre imp\u00F4t sur le revenu, dans la limite de 20% de votre revenu imposable. Un re\u00E7u fiscal vous est envoy\u00E9 automatiquement.",
  },
  {
    q: "Puis-je faire un don au nom de quelqu'un d'autre ?",
    a: "Absolument. Lors de votre don, vous pouvez choisir d'envoyer une carte d\u00E9dicative par email au b\u00E9n\u00E9ficiaire de votre choix. C'est une id\u00E9e cadeau originale et solidaire.",
  },
  {
    q: 'Comment puis-je cr\u00E9er une campagne de collecte ?',
    a: "Rendez-vous sur notre page Campagnes et cliquez sur 'Cr\u00E9er ma campagne'. En 3 minutes, vous personnalisez votre page, d\u00E9finissez votre objectif et partagez votre lien avec votre r\u00E9seau.",
  },
  {
    q: 'Travaillez-vous avec des partenaires locaux ?',
    a: "Oui, nous collaborons exclusivement avec des ONG et des coop\u00E9ratives locales dans chaque pays d'intervention. Cette approche garantit la pertinence culturelle et la durabilit\u00E9 de nos projets.",
  },
  {
    q: 'Puis-je visiter un projet sur le terrain ?',
    a: "Nous organisons des voyages solidaires deux fois par an pour nos donateurs r\u00E9currents. Contactez-nous pour conna\u00EEtre les prochaines dates et destinations.",
  },
  {
    q: 'Comment puis-je devenir b\u00E9n\u00E9vole ?',
    a: "Nous avons besoin de b\u00E9n\u00E9voles pour nos \u00E9v\u00E9nements de sensibilisation en France et pour des missions de comp\u00E9tences (communication, traduction, design). Envoyez-nous un message via le formulaire ci-dessus.",
  },
];

/* ─── Contact Info Block ─── */
function ContactInfoBlock({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <motion.div
      className="flex items-start gap-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: easeOutExpo }}
    >
      <div className="w-10 h-10 rounded-full bg-[#00A4C6]/10 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-[#00A4C6]" />
      </div>
      <div>
        <p className="text-[13px] font-medium text-[#737373] font-body">{label}</p>
        <p className="text-[15px] text-[#1A1A1A] font-body">{value}</p>
      </div>
    </motion.div>
  );
}

/* ─── Location Card ─── */
function LocationCard({
  image,
  label,
  title,
  address,
  detail,
}: {
  image: string;
  label: string;
  title: string;
  address: string;
  detail: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: easeOutExpo }}
    >
      <div className="overflow-hidden rounded-xl">
        <motion.img
          src={image}
          alt={title}
          className="w-full aspect-[16/10] object-cover"
          initial={{ scale: 1.03 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
        />
      </div>
      <p className="mt-5 text-[11px] font-semibold tracking-[0.1em] text-[#FFCC00] uppercase font-body">
        {label}
      </p>
      <h3 className="mt-1 font-display font-bold text-[22px] text-white">{title}</h3>
      <p className="mt-1 text-[14px] text-white/70 font-body">{address}</p>
      <p className="mt-1 text-[13px] text-[#A3A3A3] font-body">{detail}</p>
    </motion.div>
  );
}

/* ─── Main Contact Page ─── */
export default function Contact() {
  const [formData, setFormData] = useState({
    sujet: '',
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.prenom.trim()) e.prenom = 'Le pr\u00E9nom est requis';
    if (!formData.nom.trim()) e.nom = 'Le nom est requis';
    if (!formData.email.trim()) e.email = "L'email est requis";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      e.email = 'Veuillez entrer un email valide';
    if (!formData.sujet) e.sujet = 'Veuillez s\u00E9lectionner un sujet';
    if (!formData.message.trim()) e.message = 'Le message est requis';
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          sujet: '',
          prenom: '',
          nom: '',
          email: '',
          telephone: '',
          message: '',
        });
      }, 3000);
    }
  };

  const inputBase =
    'w-full border border-[rgba(0,0,0,0.15)] rounded-[10px] px-4 py-[14px] text-[15px] font-body bg-white text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#00A4C6] focus:ring-[3px] focus:ring-[rgba(0,164,198,0.15)] transition-all duration-200';

  return (
    <div className="font-body">
      {/* ════════ Section 1: Hero ════════ */}
      <section className="bg-[#0A0A0A] min-h-[50vh] flex items-end pb-16 md:pb-20 pt-32 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto w-full">
          <motion.p
            className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#FFCC00] font-body"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
          >
            CONTACT
          </motion.p>
          <motion.h1
            className="font-display font-black uppercase tracking-[-0.02em] text-white mt-4"
            style={{ fontSize: 'clamp(48px, 10vw, 120px)', lineHeight: 0.9 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.12 }}
          >
            Parlons d&apos;eau
          </motion.h1>
          <motion.p
            className="mt-6 text-[18px] text-white/80 font-body max-w-[560px]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.24 }}
          >
            Vous avez une question, une id&eacute;e de partenariat, ou envie de vous engager ?
            Notre &eacute;quipe vous r&eacute;pond sous 48 heures.
          </motion.p>
        </div>
      </section>

      {/* ════════ Section 2: Form & Info ════════ */}
      <section className="bg-[#F5F0E6] py-[clamp(80px,10vh,140px)] px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 lg:gap-20">
          {/* ── Left: Form ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            <p className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#00A4C6] font-body">
              FORMULAIRE
            </p>
            <h2 className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] mt-2"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              &Eacute;crivez-nous
            </h2>

            {submitted ? (
              <motion.div
                className="mt-8 p-8 bg-white rounded-2xl text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: easeOutExpo }}
              >
                <div className="w-14 h-14 rounded-full bg-[#2D8A4E]/10 flex items-center justify-center mx-auto">
                  <Send className="w-6 h-6 text-[#2D8A4E]" />
                </div>
                <h3 className="mt-4 font-display font-bold text-xl text-[#1A1A1A]">
                  Message envoy&eacute; !
                </h3>
                <p className="mt-2 text-[#737373] text-[15px]">
                  Nous vous r&eacute;pondrons dans les plus brefs d&eacute;lais.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                {/* Sujet */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.06, ease: easeOutExpo }}
                >
                  <label className="block text-[13px] font-medium text-[#737373] mb-1.5 font-body">
                    Sujet *
                  </label>
                  <select
                    value={formData.sujet}
                    onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                    className={inputBase + (errors.sujet ? ' border-[#C0392B] focus:border-[#C0392B] focus:ring-[rgba(192,57,43,0.15)]' : '')}
                  >
                    <option value="">S&eacute;lectionnez un sujet</option>
                    <option value="general">Question g&eacute;n&eacute;rale</option>
                    <option value="partenariat">Partenariat</option>
                    <option value="don">Don &amp; Finance</option>
                    <option value="presse">Presse &amp; M&eacute;dias</option>
                    <option value="benevolat">B&eacute;n&eacute;volat</option>
                    <option value="autre">Autre</option>
                  </select>
                  {errors.sujet && (
                    <p className="mt-1 text-[13px] text-[#C0392B] font-body">{errors.sujet}</p>
                  )}
                </motion.div>

                {/* Prénom + Nom */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.12, ease: easeOutExpo }}
                  >
                    <label className="block text-[13px] font-medium text-[#737373] mb-1.5 font-body">
                      Pr&eacute;nom *
                    </label>
                    <input
                      type="text"
                      value={formData.prenom}
                      onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                      placeholder="Votre pr&eacute;nom"
                      className={inputBase + (errors.prenom ? ' border-[#C0392B]' : '')}
                    />
                    {errors.prenom && (
                      <p className="mt-1 text-[13px] text-[#C0392B] font-body">{errors.prenom}</p>
                    )}
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.18, ease: easeOutExpo }}
                  >
                    <label className="block text-[13px] font-medium text-[#737373] mb-1.5 font-body">
                      Nom *
                    </label>
                    <input
                      type="text"
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      placeholder="Votre nom"
                      className={inputBase + (errors.nom ? ' border-[#C0392B]' : '')}
                    />
                    {errors.nom && (
                      <p className="mt-1 text-[13px] text-[#C0392B] font-body">{errors.nom}</p>
                    )}
                  </motion.div>
                </div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.24, ease: easeOutExpo }}
                >
                  <label className="block text-[13px] font-medium text-[#737373] mb-1.5 font-body">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="votre@email.com"
                    className={inputBase + (errors.email ? ' border-[#C0392B]' : '')}
                  />
                  {errors.email && (
                    <p className="mt-1 text-[13px] text-[#C0392B] font-body">{errors.email}</p>
                  )}
                </motion.div>

                {/* Téléphone (optional) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3, ease: easeOutExpo }}
                >
                  <label className="block text-[13px] font-medium text-[#737373] mb-1.5 font-body">
                    T&eacute;l&eacute;phone (optionnel)
                  </label>
                  <input
                    type="tel"
                    value={formData.telephone}
                    onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                    placeholder="+33 1 23 45 67 89"
                    className={inputBase}
                  />
                </motion.div>

                {/* Message */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.36, ease: easeOutExpo }}
                >
                  <label className="block text-[13px] font-medium text-[#737373] mb-1.5 font-body">
                    Message *
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Votre message..."
                    rows={5}
                    className={inputBase + (errors.message ? ' border-[#C0392B]' : '') + ' resize-none'}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[13px] text-[#C0392B] font-body">{errors.message}</p>
                  )}
                </motion.div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  className="w-full bg-[#FFCC00] text-[#0A0A0A] font-semibold text-[12px] tracking-[0.05em] uppercase rounded-full py-4 px-9 hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300 font-body"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.42, ease: easeOutExpo }}
                >
                  ENVOYER LE MESSAGE
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* ── Right: Contact Info ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
          >
            <h3 className="font-display font-bold text-[20px] text-[#1A1A1A]">
              Nos coordonn&eacute;es
            </h3>
            <div className="mt-8 space-y-8">
              <ContactInfoBlock
                icon={Mail}
                label="Email"
                value="contact@aquapourtous.org"
              />
              <ContactInfoBlock
                icon={Phone}
                label="T&eacute;l&eacute;phone"
                value="+33 1 42 68 97 00"
              />
              <ContactInfoBlock
                icon={MapPin}
                label="Si&egrave;ge social"
                value="42 Rue de la Lune, 75002 Paris, France"
              />
              <ContactInfoBlock
                icon={Clock}
                label="Horaires d'ouverture"
                value="Lundi-Vendredi, 9h00-18h00 CET"
              />
            </div>

            {/* Social links */}
            <div className="mt-10">
              <p className="text-[13px] font-medium text-[#737373] font-body mb-3">
                Suivez-nous
              </p>
              <div className="flex gap-4">
                {[Instagram, Linkedin, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="text-[#1A1A1A] hover:text-[#00A4C6] transition-colors duration-300"
                    aria-label="Social link"
                  >
                    <Icon className="w-[22px] h-[22px]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════ Section 3: Office Locations ════════ */}
      <section className="bg-[#0A0A0A] py-[clamp(80px,10vh,140px)] px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto">
          <motion.p
            className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#FFCC00] font-body text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            NOS BUREAUX
          </motion.p>
          <motion.h2
            className="font-display font-black uppercase tracking-[-0.01em] text-white text-center mt-2"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
          >
            Paris &amp; Ouagadougou
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-12">
            <LocationCard
              image="/contact-office.jpg"
              label="SI&Egrave;GE SOCIAL"
              title="Paris, France"
              address="42 Rue de la Lune, 75002 Paris"
              detail="Direction, finances, partenariats et communication"
            />
            <LocationCard
              image="/contact-field.jpg"
              label="BUREAU TERRAIN"
              title="Ouagadougou, Burkina Faso"
              address="Avenue de l'Ind&eacute;pendance, Ouagadougou"
              detail="Coordination des projets Afrique de l'Ouest et centrale"
            />
          </div>
        </div>
      </section>

      {/* ════════ Section 4: FAQ Accordion ════════ */}
      <section className="bg-[#F5F0E6] py-[clamp(80px,10vh,140px)] px-6 md:px-12 lg:px-20">
        <div className="max-w-[800px] mx-auto">
          <motion.p
            className="text-[12px] font-medium tracking-[0.15em] uppercase text-[#00A4C6] font-body text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            FAQ
          </motion.p>
          <motion.h2
            className="font-display font-black uppercase tracking-[-0.01em] text-[#1A1A1A] text-center mt-2"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
          >
            Questions fr&eacute;quentes
          </motion.h2>

          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: easeOutExpo }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="border-b border-[rgba(0,0,0,0.1)]"
                >
                  <AccordionTrigger className="py-6 text-[16px] font-semibold text-[#1A1A1A] font-body hover:no-underline [&[data-state=open]>svg]:rotate-180">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] text-[#737373] font-body leading-[1.65] pb-4">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* ════════ Section 5: Newsletter CTA ════════ */}
      <section className="bg-[#00A4C6] py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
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
              Restez inform&eacute;
            </h2>
            <p className="mt-4 text-[16px] text-white/90 font-body max-w-[400px]">
              Recevez nos rapports d&apos;impact trimestriels et les histoires de terrain
              directement dans votre bo&icirc;te mail.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15, ease: easeOutExpo }}
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Votre email"
                  className="w-full rounded-full px-6 py-[14px] bg-white/15 border border-white/30 text-white placeholder:text-white/50 text-[15px] font-body focus:outline-none focus:bg-white/25 focus:border-white transition-all duration-200"
                />
              </div>
              <button
                type="submit"
                className="bg-[#FFCC00] text-[#0A0A0A] font-semibold text-[12px] tracking-[0.05em] uppercase rounded-full py-[14px] px-7 hover:bg-[#FFB800] transition-all duration-300 shrink-0"
              >
                S&apos;ABONNER
              </button>
            </form>
            <label className="flex items-start gap-2 mt-4 cursor-pointer">
              <input
                type="checkbox"
                checked={newsletterConsent}
                onChange={(e) => setNewsletterConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-white/30 bg-white/15 text-[#FFCC00] focus:ring-white/30"
              />
              <span className="text-[12px] text-white/70 font-body">
                J&apos;accepte de recevoir la newsletter d&apos;Aqua Pour Tous
              </span>
            </label>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
