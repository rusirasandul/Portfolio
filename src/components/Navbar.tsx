import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';

const NAV_LINKS = [
  { id: 'about', label: 'Profile' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Selected Work' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Expertise' },
  { id: 'achievements', label: 'Insights' },
  { id: 'contact', label: 'Contact' },
];

const CV_URL =
  'https://drive.google.com/file/d/1fKUmOiahHyCtY5J0KmwEKH05yOmuFUSd/view?usp=sharing';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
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
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/[0.08] bg-ink-950/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-width flex h-20 items-center justify-between gap-4 px-6 sm:px-10 lg:px-12">
        {/* Monogram & Name */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-3 text-left"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-ink-900 font-serif text-lg font-semibold text-zinc-100 transition-colors group-hover:border-accent">
            RS
          </span>
          <div>
            <div className="text-sm font-semibold tracking-tight text-zinc-100">
              Rusira Sandul
            </div>
            <div className="text-[11px] text-zinc-500">
              Software Engineer
            </div>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`relative px-3.5 py-2 text-[13px] font-medium transition-colors ${
                activeSection === id
                  ? 'text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <span>{label}</span>
              {activeSection === id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-3.5 bottom-1 h-[1.5px] bg-accent"
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/coffeewithme"
            className="hidden items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.02] px-4 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-accent/50 hover:text-accent-light md:inline-flex"
          >
            <Coffee size={13} className="text-accent" />
            Meet for Coffee
          </Link>
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-zinc-100 px-4 py-2 text-xs font-semibold text-ink-950 transition-all hover:bg-accent-light sm:inline-flex"
          >
            Résumé
            <ArrowUpRight size={14} />
          </a>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-200 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-white/[0.08] bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-width space-y-1 px-6 py-5">
              {NAV_LINKS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                    activeSection === id
                      ? 'bg-accent/10 text-accent-light'
                      : 'text-zinc-300 hover:bg-white/[0.04]'
                  }`}
                >
                  {label}
                </button>
              ))}
              <div className="mt-4 grid grid-cols-2 gap-3 pt-3 border-t border-white/[0.08]">
                <Link
                  to="/coffeewithme"
                  onClick={() => setMenuOpen(false)}
                  className="btn-ghost !py-2.5 !px-4 !text-xs"
                >
                  <Coffee size={14} className="text-accent" />
                  Meet for Coffee
                </Link>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !py-2.5 !px-4 !text-xs"
                >
                  Résumé
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
