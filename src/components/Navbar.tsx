import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { IronManHelmetIcon } from './StarkHud';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Feed' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const CV_URL =
  'https://drive.google.com/file/d/1fKUmOiahHyCtY5J0KmwEKH05yOmuFUSd/view?usp=sharing';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex w-full max-w-5xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          isScrolled
            ? 'glass shadow-card'
            : 'border border-cyan-400/15 bg-ink-900/55 backdrop-blur-md'
        }`}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2.5"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-amber-400/50 bg-gradient-to-br from-red-600 via-red-800 to-ink-900 shadow-glow-sm">
            <IronManHelmetIcon size={24} />
          </span>
          <div className="hidden text-left sm:block">
            <div className="font-display text-xs font-bold uppercase tracking-[0.18em] text-zinc-100">
              Rusira Sandul
            </div>
            <div className="font-mono text-[10px] tracking-widest text-cyan-400">
              STARK.OS // MK-85
            </div>
          </div>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`relative rounded-full px-3.5 py-1.5 font-display text-xs uppercase tracking-wider font-semibold transition-colors ${
                activeSection === id
                  ? 'text-amber-300'
                  : 'text-zinc-400 hover:text-cyan-300'
              }`}
            >
              {activeSection === id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full border border-cyan-400/45 bg-gradient-to-r from-red-600/25 via-amber-500/15 to-cyan-400/20 shadow-glow-sm"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !px-4 !py-2 !text-[11px] hidden sm:inline-flex"
          >
            <Download size={14} />
            Dossier
          </a>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/[0.06] text-cyan-300 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute left-4 right-4 top-20 z-50 lg:hidden"
          >
            <div className="glass rounded-2xl p-3 shadow-card">
              <div className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className={`rounded-xl px-4 py-3 text-left font-display text-xs uppercase tracking-wider font-semibold transition-colors ${
                      activeSection === id
                        ? 'border border-amber-400/40 bg-red-600/20 text-amber-300'
                        : 'text-zinc-300 hover:bg-cyan-400/10 hover:text-cyan-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-2 flex w-full justify-center !py-3"
              >
                <Download size={15} />
                Download Dossier (CV)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
