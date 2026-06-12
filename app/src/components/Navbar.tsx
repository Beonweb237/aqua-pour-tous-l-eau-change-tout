import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Programmes', href: '/programmes/sante' },
  { label: 'Notre Impact', href: '/notre-impact' },
  { label: "\u00C0 Propos", href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
];

const easeOutExpo = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: easeOutExpo }}
        className={
          'fixed top-0 left-0 right-0 z-[1000] h-20 flex items-center transition-all duration-400 ' +
          (scrolled
            ? 'bg-[rgba(10,10,10,0.95)] backdrop-blur-[12px]'
            : 'bg-transparent')
        }
      >
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-white">
            <Droplets className="w-7 h-7 text-[#00A4C6]" strokeWidth={2.5} />
            <span className="font-display font-black text-sm tracking-[0.05em] uppercase">
              AQUA POUR TOUS
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="font-body text-sm text-white/80 hover:text-white transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/faire-un-don"
              className="font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] px-7 py-3 rounded-full hover:bg-[#FFB800] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(255,204,0,0.25)] transition-all duration-300"
              style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
            >
              FAIRE UN DON
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[1001] bg-[#0A0A0A] flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-6 right-6 text-white p-2"
              onClick={() => setMobileOpen(false)}
              aria-label="Fermer le menu"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              className="flex flex-col items-center gap-8"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.08 },
                },
              }}
            >
              {navLinks.map((link) => (
                <motion.div
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5, ease: easeOutExpo }}
                >
                  <Link
                    to={link.href}
                    className="font-display font-black text-2xl text-white uppercase tracking-tight hover:text-[#00A4C6] transition-colors duration-300"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, ease: easeOutExpo }}
              >
                <Link
                  to="/faire-un-don"
                  className="font-body text-xs font-semibold tracking-[0.05em] uppercase bg-[#FFCC00] text-[#0A0A0A] px-7 py-3 rounded-full hover:bg-[#FFB800] transition-all duration-300 mt-4"
                  onClick={() => setMobileOpen(false)}
                >
                  FAIRE UN DON
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
