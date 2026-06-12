import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  ShieldCheck,
  Receipt,
  Lock,
  CreditCard,
  Check,
  ChevronRight,
  Droplets,
  Quote,
  Heart,
  Share2,
  Facebook,
  Twitter,
} from 'lucide-react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

/* ------------------------------------------------------------------ */
/*  Easing tokens                                                      */
/* ------------------------------------------------------------------ */
const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number];
const easeSpring = [0.34, 1.56, 0.64, 1] as [number, number, number, number];

/* ------------------------------------------------------------------ */
/*  Utility: scroll-reveal helper                                     */
/* ------------------------------------------------------------------ */
function useScrollReveal(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: threshold });
  return { ref, inView };
}

/* ------------------------------------------------------------------ */
/*  Impact calculation helper                                          */
/* ------------------------------------------------------------------ */
function getImpactText(amount: number): string {
  const people = Math.max(1, Math.round((amount / 10) * 2));
  return `Votre don de ${amount}\u20AC fournit l'eau potable \u00E0 ${people} personnes pour 10 ans.`;
}

/* ================================================================== */
/*  SECTION 1 — HERO                                                  */
/* ================================================================== */
function HeroSection() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
      {/* Background */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: easeOutExpo }}
        className="absolute inset-0"
      >
        <img
          src="/donation-hero.jpg"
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
      <div className="relative z-10 text-center px-6 pt-20">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: easeOutExpo }}
          className="font-body font-medium text-xs tracking-[0.15em] uppercase text-[#FFCC00] mb-4"
        >
          FAIRE UN DON
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: easeOutExpo }}
          className="font-display font-black uppercase text-white"
          style={{
            fontSize: 'clamp(40px, 8vw, 96px)',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
          }}
        >
          Votre goutte fait l&apos;océan
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: easeOutExpo }}
          className="font-body text-lg mt-6 max-w-[520px] mx-auto"
          style={{ color: 'rgba(255,255,255,0.8)' }}
        >
          100% de votre don finance des projets d&apos;eau potable sur le terrain.
          Zéro frais cachés, totale transparence.
        </motion.p>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6, ease: easeOutExpo }}
          className="mt-8 flex flex-wrap items-center justify-center gap-6"
        >
          {[
            { icon: ShieldCheck, label: '100% transparent' },
            { icon: Receipt, label: 'Déductible des impôts' },
            { icon: Lock, label: 'Paiement sécurisé' },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-2">
              <badge.icon className="w-4 h-4 text-[#FFCC00]" strokeWidth={2} />
              <span className="font-body font-medium text-xs text-[#FFCC00]">
                {badge.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 2 — DONATION WIDGET                                       */
/* ================================================================== */

/* ---- Frequency Toggle ---- */
type Frequency = 'once' | 'monthly';

function FrequencyToggle({
  value,
  onChange,
}: {
  value: Frequency;
  onChange: (f: Frequency) => void;
}) {
  return (
    <div className="flex bg-[#F5F0E6] rounded-full p-[3px]">
      {(['once', 'monthly'] as Frequency[]).map((f) => (
        <button
          key={f}
          type="button"
          onClick={() => onChange(f)}
          className={
            'flex-1 font-body text-[13px] font-semibold rounded-full py-3 px-6 transition-all duration-300 cursor-pointer ' +
            (value === f
              ? 'bg-[#0A0A0A] text-white'
              : 'bg-transparent text-[#737373] hover:text-[#1A1A1A]')
          }
          style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}
        >
          {f === 'once' ? 'DON PONCTUEL' : 'DON MENSUEL'}
        </button>
      ))}
    </div>
  );
}

/* ---- Amount Pills ---- */
const presetAmounts = [10, 25, 50, 100, 250];

function AmountSelector({
  selectedAmount,
  onSelect,
  customAmount,
  onCustomChange,
  isCustom,
}: {
  selectedAmount: number | null;
  onSelect: (amount: number) => void;
  customAmount: string;
  onCustomChange: (v: string) => void;
  isCustom: boolean;
}) {
  return (
    <div className="mt-8">
      <p className="font-body font-medium text-sm text-[#1A1A1A] mb-4">
        Montant du don
      </p>
      <div className="grid grid-cols-3 gap-3">
        {presetAmounts.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => onSelect(amount)}
            className={
              'font-body font-semibold text-base rounded-full py-3.5 border-2 transition-all duration-200 cursor-pointer ' +
              (selectedAmount === amount && !isCustom
                ? 'border-[#00A4C6] text-[#00A4C6]'
                : 'border-[rgba(0,0,0,0.1)] text-[#1A1A1A] hover:border-[rgba(0,0,0,0.2)]')
            }
            style={
              selectedAmount === amount && !isCustom
                ? { background: 'rgba(0,164,198,0.08)' }
                : {}
            }
          >
            {amount}{'\u20AC'}
          </button>
        ))}
        {/* Custom amount pill */}
        <button
          type="button"
          onClick={() => onSelect(-1)}
          className={
            'font-body font-semibold text-base rounded-full py-3.5 border-2 transition-all duration-200 cursor-pointer ' +
            (isCustom
              ? 'border-[#00A4C6] text-[#00A4C6]'
              : 'border-[rgba(0,0,0,0.1)] text-[#1A1A1A] hover:border-[rgba(0,0,0,0.2)]')
          }
          style={isCustom ? { background: 'rgba(0,164,198,0.08)' } : {}}
        >
          Autre
        </button>
      </div>

      {/* Custom input */}
      <AnimatePresence>
        {isCustom && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: easeOutExpo }}
            className="mt-3 overflow-hidden"
          >
            <input
              type="number"
              value={customAmount}
              onChange={(e) => onCustomChange(e.target.value)}
              placeholder="Entrez un montant"
              className="w-full font-body text-base bg-[#F5F0E6] border border-[rgba(0,0,0,0.15)] rounded-[10px] px-4 py-3.5 text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#00A4C6] focus:shadow-[0_0_0_3px_rgba(0,164,198,0.15)] transition-all"
              autoFocus
              min={1}
              aria-label="Montant personnalisé du don"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---- Personal Info ---- */
function PersonalInfoStep({
  data,
  onChange,
}: {
  data: { firstName: string; lastName: string; email: string; phone: string; newsletter: boolean };
  onChange: (field: string, value: string | boolean) => void;
}) {
  return (
    <div className="mt-8 space-y-4">
      <p className="font-body font-medium text-sm text-[#1A1A1A]">
        Vos coordonnées
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          value={data.firstName}
          onChange={(e) => onChange('firstName', e.target.value)}
          placeholder="Prénom"
          className="w-full font-body text-[15px] bg-[#F5F0E6] border border-[rgba(0,0,0,0.15)] rounded-[10px] px-4 py-3.5 text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#00A4C6] focus:shadow-[0_0_0_3px_rgba(0,164,198,0.15)] transition-all"
          aria-label="Prénom"
        />
        <input
          type="text"
          value={data.lastName}
          onChange={(e) => onChange('lastName', e.target.value)}
          placeholder="Nom"
          className="w-full font-body text-[15px] bg-[#F5F0E6] border border-[rgba(0,0,0,0.15)] rounded-[10px] px-4 py-3.5 text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#00A4C6] focus:shadow-[0_0_0_3px_rgba(0,164,198,0.15)] transition-all"
          aria-label="Nom"
        />
      </div>
      <input
        type="email"
        value={data.email}
        onChange={(e) => onChange('email', e.target.value)}
        placeholder="Email"
        className="w-full font-body text-[15px] bg-[#F5F0E6] border border-[rgba(0,0,0,0.15)] rounded-[10px] px-4 py-3.5 text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#00A4C6] focus:shadow-[0_0_0_3px_rgba(0,164,198,0.15)] transition-all"
        aria-label="Email"
      />
      <input
        type="tel"
        value={data.phone}
        onChange={(e) => onChange('phone', e.target.value)}
        placeholder="Téléphone (optionnel)"
        className="w-full font-body text-[15px] bg-[#F5F0E6] border border-[rgba(0,0,0,0.15)] rounded-[10px] px-4 py-3.5 text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#00A4C6] focus:shadow-[0_0_0_3px_rgba(0,164,198,0.15)] transition-all"
        aria-label="Téléphone (optionnel)"
      />
      <label className="flex items-center gap-3 cursor-pointer pt-2">
        <input
          type="checkbox"
          checked={data.newsletter}
          onChange={(e) => onChange('newsletter', e.target.checked)}
          className="w-4 h-4 rounded border-[rgba(0,0,0,0.2)] text-[#00A4C6] focus:ring-[#00A4C6] accent-[#00A4C6]"
          aria-label="Recevoir des nouvelles du projet"
        />
        <span className="font-body text-sm text-[#737373]">
          Je souhaite recevoir des nouvelles du projet
        </span>
      </label>
    </div>
  );
}

/* ---- Payment Step ---- */
function PaymentStep() {
  const [method, setMethod] = useState<'card' | 'paypal' | 'transfer'>('card');

  const methods = [
    { key: 'card' as const, label: 'Carte Bancaire', icon: CreditCard },
    { key: 'paypal' as const, label: 'PayPal' },
    { key: 'transfer' as const, label: 'Virement' },
  ];

  return (
    <div className="mt-8 space-y-4">
      <p className="font-body font-medium text-sm text-[#1A1A1A]">Paiement</p>

      {/* Method tabs */}
      <div className="flex gap-2">
        {methods.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setMethod(m.key)}
            className={
              'flex items-center gap-2 font-body text-sm font-medium rounded-lg px-4 py-2.5 border transition-all duration-200 cursor-pointer ' +
              (method === m.key
                ? 'border-[#00A4C6] text-[#00A4C6] bg-[rgba(0,164,198,0.08)]'
                : 'border-[rgba(0,0,0,0.1)] text-[#737373] hover:border-[rgba(0,0,0,0.2)]')
            }
          >
            {m.icon && <m.icon className="w-4 h-4" />}
            {m.label}
          </button>
        ))}
      </div>

      {/* Card fields */}
      <AnimatePresence mode="wait">
        {method === 'card' && (
          <motion.div
            key="card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: easeOutExpo }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="Numéro de carte"
              className="w-full font-body text-[15px] bg-[#F5F0E6] border border-[rgba(0,0,0,0.15)] rounded-[10px] px-4 py-3.5 text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#00A4C6] focus:shadow-[0_0_0_3px_rgba(0,164,198,0.15)] transition-all"
              aria-label="Numéro de carte"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="MM / AA"
                className="w-full font-body text-[15px] bg-[#F5F0E6] border border-[rgba(0,0,0,0.15)] rounded-[10px] px-4 py-3.5 text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#00A4C6] focus:shadow-[0_0_0_3px_rgba(0,164,198,0.15)] transition-all"
                aria-label="Date d'expiration"
              />
              <input
                type="text"
                placeholder="CVC"
                className="w-full font-body text-[15px] bg-[#F5F0E6] border border-[rgba(0,0,0,0.15)] rounded-[10px] px-4 py-3.5 text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none focus:border-[#00A4C6] focus:shadow-[0_0_0_3px_rgba(0,164,198,0.15)] transition-all"
                aria-label="CVC"
              />
            </div>
          </motion.div>
        )}

        {method === 'paypal' && (
          <motion.div
            key="paypal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: easeOutExpo }}
            className="py-6 text-center"
          >
            <p className="font-body text-[#737373] text-sm">
              Vous allez être redirigé vers PayPal pour finaliser votre don en toute sécurité.
            </p>
          </motion.div>
        )}

        {method === 'transfer' && (
          <motion.div
            key="transfer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: easeOutExpo }}
            className="py-6 text-center"
          >
            <p className="font-body text-[#737373] text-sm">
              Les coordonnées bancaires vous seront envoyées par email.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="font-body text-xs text-[#737373] mt-2">
        Vos données sont chiffrées et sécurisées par Stripe
      </p>
    </div>
  );
}

/* ---- Confirmation Step ---- */
function ConfirmationStep({
  amount,
  frequency,
}: {
  amount: number;
  frequency: Frequency;
}) {
  const receiptNumber = `APT-2026-${Math.floor(10000 + Math.random() * 90000)}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: easeOutExpo }}
      className="mt-8 text-center"
    >
      {/* Success checkmark */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2, ease: easeSpring }}
        className="w-20 h-20 rounded-full bg-[#2D8A4E] flex items-center justify-center mx-auto mb-6"
      >
        <Check className="w-10 h-10 text-white" strokeWidth={3} />
      </motion.div>

      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: easeOutExpo }}
        className="font-display font-black text-2xl text-[#1A1A1A] uppercase"
      >
        Merci pour votre générosité !
      </motion.h3>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="font-body text-[#737373] mt-2"
      >
        Votre don de{' '}
        <span className="font-semibold text-[#1A1A1A]">{amount}{'\u20AC'}</span>{' '}
        {frequency === 'monthly' ? '(mensuel)' : '(ponctuel)'}
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="font-body text-xs text-[#A3A3A3] mt-2"
      >
        Reçu : {receiptNumber}
      </motion.p>

      {/* Impact summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8, ease: easeOutExpo }}
        className="mt-6 p-4 rounded-xl bg-[rgba(0,164,198,0.08)] border border-[rgba(0,164,198,0.2)]"
      >
        <Droplets className="w-6 h-6 text-[#00A4C6] mx-auto mb-2" />
        <p className="font-body text-sm text-[#00A4C6]">
          {getImpactText(amount)}
        </p>
      </motion.div>

      {/* Track impact CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0, ease: easeOutExpo }}
        className="mt-6"
      >
        <Link
          to="/notre-impact"
          className="inline-flex items-center gap-2 font-body text-sm font-semibold text-[#00A4C6] hover:text-[#007A99] transition-colors"
        >
          Suivre votre impact
          <ChevronRight className="w-4 h-4" />
        </Link>
      </motion.div>

      {/* Share buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="mt-6 flex items-center justify-center gap-3"
      >
        <span className="font-body text-xs text-[#A3A3A3] mr-1">
          Partager :
        </span>
        <button
          type="button"
          className="w-9 h-9 rounded-full bg-[#1877F2] flex items-center justify-center text-white hover:opacity-80 transition-opacity cursor-pointer"
          aria-label="Partager sur Facebook"
        >
          <Facebook className="w-4 h-4" />
        </button>
        <button
          type="button"
          className="w-9 h-9 rounded-full bg-[#1DA1F2] flex items-center justify-center text-white hover:opacity-80 transition-opacity cursor-pointer"
          aria-label="Partager sur Twitter"
        >
          <Twitter className="w-4 h-4" />
        </button>
        <button
          type="button"
          className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center text-white hover:opacity-80 transition-opacity cursor-pointer"
          aria-label="Partager sur WhatsApp"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ---- Progress Dots ---- */
function ProgressDots({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={
            'h-2 rounded-full transition-all duration-300 ' +
            (i <= current ? 'bg-[#00A4C6] w-6' : 'bg-[rgba(0,0,0,0.1)] w-2')
          }
        />
      ))}
    </div>
  );
}

/* ---- Main Donation Widget ---- */
function DonationWidget() {
  const [step, setStep] = useState(0);
  const [frequency, setFrequency] = useState<Frequency>('once');
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50);
  const [isCustom, setIsCustom] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [personalInfo, setPersonalInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    newsletter: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 4;

  const effectiveAmount = isCustom
    ? Math.max(1, parseInt(customAmount, 10) || 0)
    : selectedAmount || 0;

  const handleAmountSelect = (amount: number) => {
    if (amount === -1) {
      setIsCustom(true);
      setSelectedAmount(null);
    } else {
      setIsCustom(false);
      setSelectedAmount(amount);
    }
  };

  const handleContinue = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(3);
    }, 1500);
  };

  const canProceed = () => {
    if (step === 0) return effectiveAmount >= 1;
    if (step === 1)
      return (
        personalInfo.firstName &&
        personalInfo.lastName &&
        personalInfo.email
      );
    if (step === 2) return true;
    return false;
  };

  return (
    <section
      className="bg-[#F5F0E6]"
      style={{ padding: 'clamp(60px, 8vh, 100px) 0' }}
    >
      <div className="max-w-[640px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="bg-white rounded-[20px] p-8 md:p-12"
          style={{ boxShadow: '0 8px 48px rgba(0,0,0,0.08)' }}
        >
          <ProgressDots current={step} total={totalSteps} />

          <AnimatePresence mode="wait">
            {/* Step 0: Frequency & Amount */}
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: easeOutExpo }}
              >
                <FrequencyToggle value={frequency} onChange={setFrequency} />
                <AmountSelector
                  selectedAmount={selectedAmount}
                  onSelect={handleAmountSelect}
                  customAmount={customAmount}
                  onCustomChange={setCustomAmount}
                  isCustom={isCustom}
                />

                {/* Impact text */}
                <AnimatePresence mode="wait">
                  {effectiveAmount > 0 && (
                    <motion.p
                      key={effectiveAmount}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="font-body italic text-sm text-[#00A4C6] text-center mt-4"
                    >
                      {getImpactText(effectiveAmount)}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Step 1: Personal Info */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: easeOutExpo }}
              >
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="font-body text-sm text-[#737373] hover:text-[#1A1A1A] mb-4 flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  Retour
                </button>
                <PersonalInfoStep
                  data={personalInfo}
                  onChange={(field, value) =>
                    setPersonalInfo((prev) => ({ ...prev, [field]: value }))
                  }
                />
              </motion.div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: easeOutExpo }}
              >
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="font-body text-sm text-[#737373] hover:text-[#1A1A1A] mb-4 flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  Retour
                </button>
                <PaymentStep />
              </motion.div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <ConfirmationStep
                amount={effectiveAmount}
                frequency={frequency}
              />
            )}
          </AnimatePresence>

          {/* CTA button */}
          {step < 3 && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: easeOutExpo }}
              type="button"
              onClick={step === 2 ? handleSubmit : handleContinue}
              disabled={!canProceed() || isSubmitting}
              className={
                'w-full mt-8 font-body font-bold text-[15px] tracking-[0.02em] rounded-full py-4.5 px-9 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ' +
                (canProceed() && !isSubmitting
                  ? 'bg-[#FFCC00] text-[#0A0A0A] hover:bg-[#FFB800] hover:scale-[1.02] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)]'
                  : 'bg-[#EBE3D5] text-[#A3A3A3] cursor-not-allowed')
              }
              style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="w-5 h-5 border-2 border-[#0A0A0A] border-t-transparent rounded-full"
                  />
                  Traitement en cours...
                </>
              ) : step === 2 ? (
                <>
                  <Heart className="w-4 h-4" />
                  FAIRE UN DON DE {effectiveAmount}{'\u20AC'}
                </>
              ) : (
                <>
                  Continuer
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          )}
        </motion.div>

        {/* Below widget notes */}
        <div className="mt-6 text-center space-y-2">
          <p className="font-body text-[13px] text-[#737373]">
            Vous préférez un virement bancaire ?{' '}
            <Link
              to="/contact"
              className="text-[#00A4C6] hover:underline"
            >
              Contactez-nous
            </Link>
          </p>
          <p className="font-body text-[13px] text-[#737373]">
            Les dons sont déductibles à hauteur de 66% de votre
            impôt sur le revenu.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 3 — IMPACT CALCULATOR                                     */
/* ================================================================== */
function ImpactCalculatorSection() {
  const { ref, inView } = useScrollReveal();
  const [sliderValue, setSliderValue] = useState(50);

  const impactCards = [
    {
      amount: 10,
      impact: 'Fournit\u2019eau potable à 2 personnes pour 10 ans',
      detail: 'Inclut forage, pompe et formation maintenance',
    },
    {
      amount: 50,
      impact: 'Équipe une école de fontaines potables',
      detail: 'Bénéficie à 150 élèves et leurs familles',
    },
    {
      amount: 200,
      impact: 'Finance un puits communautaire complet',
      detail: 'Sert 500+ personnes dans un village entier',
    },
  ];

  return (
    <section
      ref={ref}
      className="bg-[#0A0A0A]"
      style={{ padding: 'clamp(80px, 10vh, 140px) 0' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="font-body font-medium text-xs tracking-[0.15em] uppercase text-[#FFCC00] text-center mb-4"
        >
          VOTRE IMPACT
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
          className="font-display font-black uppercase text-white text-center mb-12"
          style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          }}
        >
          Chaque euro compte
        </motion.h2>

        {/* Interactive Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
          className="max-w-[600px] mx-auto mb-16"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-display font-black text-4xl text-[#FFCC00]">
              {sliderValue}{'\u20AC'}
            </span>
            <span className="font-body text-sm text-[rgba(255,255,255,0.8)] text-right">
              {getImpactText(sliderValue)}
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={500}
            step={5}
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #00A4C6 0%, #00A4C6 ${((sliderValue - 5) / (500 - 5)) * 100}%, rgba(255,255,255,0.1) ${((sliderValue - 5) / (500 - 5)) * 100}%, rgba(255,255,255,0.1) 100%)`,
              accentColor: '#00A4C6',
            }}
            aria-label="Montant du don"
          />
          <div className="flex justify-between mt-2">
            <span className="font-body text-xs text-[#737373]">5{'\u20AC'}</span>
            <span className="font-body text-xs text-[#737373]">500{'\u20AC'}</span>
          </div>
        </motion.div>

        {/* Impact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {impactCards.map((card, i) => (
            <motion.div
              key={card.amount}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.3 + i * 0.15,
                ease: easeOutExpo,
              }}
              whileHover={{
                y: -6,
                borderColor: 'rgba(255,255,255,0.2)',
              }}
              className="rounded-2xl p-8 lg:p-12 text-center transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <span className="font-display font-black text-[40px] text-[#FFCC00]">
                {card.amount}{'\u20AC'}
              </span>
              <div
                className="w-10 h-[1px] mx-auto my-4"
                style={{ background: 'rgba(255,255,255,0.1)' }}
              />
              <p className="font-body text-base" style={{ color: 'rgba(255,255,255,0.8)' }}>
                {card.impact}
              </p>
              <p className="font-body text-[13px] text-[#737373] mt-2">
                {card.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 4 — DONOR TESTIMONIALS                                    */
/* ================================================================== */
const testimonials = [
  {
    quote:
      'Je donne 15\u20AC par mois depuis 3 ans. Recevoir les photos GPS des projets que je finance me donne une confiance totale.',
    name: 'Sophie Bernard',
    detail: 'Donatrice mensuelle depuis 2022 — Paris, France',
    badge: '15\u20AC/mois',
  },
  {
    quote:
      "J'ai offert mon anniversaire et récolté 3 200\u20AC. Voir le puits porter le nom de ma famille au Burkina Faso était le plus beau cadeau.",
    name: 'Pierre Lemoine',
    detail: 'Donateur ponctuel — Campagne anniversaire 2024',
    badge: '3 200\u20AC',
  },
  {
    quote:
      "Notre entreprise double chaque don de nos employés. Aqua Pour Tous est devenu notre partenaire humanitaire de référence.",
    name: 'Nathalie Roche, DRH',
    detail: 'Partenaire corporate — TechnoVision SAS',
    badge: '50 000\u20AC/an',
  },
];

function TestimonialsSection() {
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
          TÉMOIGNAGES DE DONATEURS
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
          Pourquoi ils donnent
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.15,
                ease: easeOutExpo,
              }}
              className="bg-white rounded-2xl p-8 lg:p-10"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              {/* Quote mark */}
              <Quote className="w-10 h-10 text-[#00A4C6] opacity-30 mb-4" strokeWidth={2} />

              <p
                className="font-body italic text-[15px] text-[#1A1A1A]"
                style={{ lineHeight: 1.65 }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="mt-6">
                <p className="font-body font-semibold text-sm text-[#1A1A1A]">
                  {t.name}
                </p>
                <p className="font-body text-[13px] text-[#737373]">
                  {t.detail}
                </p>
              </div>

              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.5 + i * 0.15,
                  ease: easeSpring,
                }}
                className="inline-block mt-3 bg-[#FFCC00] text-[#0A0A0A] rounded-full px-3 py-1 font-body text-[11px] font-semibold"
              >
                {t.badge}
              </motion.span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 5 — FAQ                                                   */
/* ================================================================== */
const faqItems = [
  {
    question: 'Où va mon don ?',
    answer:
      "100% de votre don finance des projets d'eau potable sur le terrain : forages, pompes, systèmes de filtration et programmes de formation. Nos frais de fonctionnement sont couverts par des donateurs privés séparés.",
  },
  {
    question: 'Puis-je déduire mon don des impôts ?',
    answer:
      "Oui, les dons sont déductibles à hauteur de 66% de votre impôt sur le revenu, dans la limite de 20% de votre revenu imposable. Vous recevrez un reçu fiscal par email après chaque don.",
  },
  {
    question: "Comment puis-je suivre l'impact de mon don ?",
    answer:
      "Chaque donateur reçoit des mises à jour par email avec des photos GPS du projet financé, des rapports de terrain et des témoignages de la communauté bénéficiaire.",
  },
  {
    question: 'Puis-je annuler mon don récurrent ?',
    answer:
      "Oui, vous pouvez annuler votre don mensuel à tout moment depuis votre espace donateur ou en nous contactant directement. Il n'y a aucun engagement de durée.",
  },
];

function FAQSection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section
      ref={ref}
      className="bg-[#F5F0E6]"
      style={{ padding: 'clamp(60px, 8vh, 100px) 0' }}
    >
      <div className="max-w-[800px] mx-auto px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="font-body font-medium text-xs tracking-[0.15em] uppercase text-[#00A4C6] mb-4 text-center"
        >
          FAQ
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
          className="font-display font-black uppercase text-[#1A1A1A] mb-10 text-center"
          style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          }}
        >
          Questions fréquentes
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqItems.map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white rounded-xl px-6 border-none"
                style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}
              >
                <AccordionTrigger className="font-body font-medium text-[15px] text-[#1A1A1A] hover:no-underline py-4">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="font-body text-sm text-[#737373] pb-4">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 6 — FINAL CTA                                             */
/* ================================================================== */
function FinalCTASection() {
  const { ref, inView } = useScrollReveal();

  return (
    <section
      ref={ref}
      className="bg-[#00A4C6]"
      style={{ padding: '80px 0' }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="font-display font-black uppercase text-white"
          style={{
            fontSize: 'clamp(32px, 5vw, 64px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
          }}
        >
          L&apos;eau ne peut pas attendre
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
          className="font-body text-lg mt-4 max-w-[520px] mx-auto"
          style={{ color: 'rgba(255,255,255,0.9)' }}
        >
          Chaque minute, un enfant meurt d&apos;une maladie liée à
          l&apos;eau contaminée. Votre don peut changer cela aujourd&apos;hui.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
          className="mt-8"
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-block font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] px-9 py-4 rounded-full hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
            style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
          >
            FAIRE UN DON MAINTENANT
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  MAIN PAGE COMPONENT                                               */
/* ================================================================== */
export default function FaireUnDon() {
  return (
    <div>
      <HeroSection />
      <DonationWidget />
      <ImpactCalculatorSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
    </div>
  );
}
