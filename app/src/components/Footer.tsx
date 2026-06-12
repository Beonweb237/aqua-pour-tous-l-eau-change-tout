import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Youtube } from 'lucide-react';

const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number];

const navigationLinks = [
  { label: 'Programmes', href: '/programmes/sante' },
  { label: 'Notre Impact', href: '/notre-impact' },
  { label: "\u00C0 Propos", href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
];

const legalLinks = [
  { label: 'Politique de confidentialit\u00E9', href: '#' },
  { label: "Conditions d'utilisation", href: '#' },
  { label: 'Mentions l\u00E9gales', href: '#' },
];

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      {/* Brand Statement */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: easeOutExpo }}
        className="pt-20 pb-12 px-6 md:px-12 lg:px-20"
      >
        <h2
          className="font-display font-black uppercase tracking-[-0.02em] text-center"
          style={{ fontSize: 'clamp(32px, 8vw, 96px)', lineHeight: 0.9 }}
        >
          FAISONS LA DIFF&Eacute;RENCE
        </h2>
      </motion.div>

      {/* Four Column Grid */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Contact */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-body font-medium text-sm text-white mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-[#A3A3A3]">
              <p>12 rue de l'Eau</p>
              <p>75011 Paris, France</p>
              <p>contact@aquapourtous.org</p>
              <p>+33 1 23 45 67 89</p>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-body font-medium text-sm text-white mb-4">Navigation</h3>
            <div className="space-y-2">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block text-sm text-[#A3A3A3] hover:text-white transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-body font-medium text-sm text-white mb-4">L&eacute;gal</h3>
            <div className="space-y-2">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-[#A3A3A3] hover:text-white transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="font-body font-medium text-sm text-white mb-4">R&eacute;seaux</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-[#A3A3A3] hover:text-white transition-colors duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 px-6 md:px-12 lg:px-20 py-6">
        <p className="text-center text-xs text-[#737373]">
          &copy; 2025 Aqua Pour Tous. Tous droits r&eacute;serv&eacute;s.
        </p>
      </div>
    </footer>
  );
}
