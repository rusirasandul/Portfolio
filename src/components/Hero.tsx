import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Twitter, ArrowDown, ArrowUpRight, Download, Cpu } from 'lucide-react';
import { ArcReactor } from './StarkHud';

const FOCUS_AREAS = [
  'AI Engineering',
  'Cyber Security',
  'Full-Scale Applications',
  'Project Management',
  'Cloud Architecture',
  'DevOps Engineering',
];

const SOCIALS = [
  { icon: Github, href: 'https://github.com/rusirasandul', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/rusira-sandul-b6bb87292', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:rusirasandulhw@gmail.com', label: 'Email' },
  { icon: Twitter, href: 'https://x.com/RusiraS64320', label: 'X (Twitter)' },
];

const CV_URL =
  'https://drive.google.com/file/d/1fKUmOiahHyCtY5J0KmwEKH05yOmuFUSd/view?usp=sharing';

const STATS = [
  { code: 'MK-II', value: '2x', label: 'Concurrent Degrees' },
  { code: 'SYS-10', value: '10+', label: 'Deployed Suits / Apps' },
  { code: 'CMD-07', value: '7+', label: 'Command & Leadership' },
];

const Hero = () => {
  const [currentFocus, setCurrentFocus] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentFocus((prev) => (prev + 1) % FOCUS_AREAS.length),
      2200
    );
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-28 pb-16 sm:px-8">
      {/* Ambient Stark Industries HUD Grid + Crimson/Gold/Arc-Cyan Plasma */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-faint bg-[size:46px_46px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_40%,#000_55%,transparent_100%)]" />
        <div className="absolute left-1/2 top-[-12%] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-red-600/22 blur-[140px] animate-float-slow" />
        <div className="absolute right-[8%] top-[28%] h-[340px] w-[340px] rounded-full bg-cyan-400/16 blur-[130px] animate-float" />
        <div className="absolute left-[6%] bottom-[8%] h-[320px] w-[320px] rounded-full bg-amber-400/14 blur-[130px]" />
      </div>

      <div className="container-width relative z-10 flex flex-col items-center text-center">
        {/* Spinning Arc Reactor Core Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-4"
        >
          <ArcReactor size={132} />
        </motion.div>

        {/* J.A.R.V.I.S. Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 inline-flex max-w-[92vw] items-center gap-2.5 rounded-full border border-cyan-400/35 bg-ink-900/80 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-widest text-cyan-300 shadow-glow-sm backdrop-blur-md sm:text-xs"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-80" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
          </span>
          <Cpu size={13} className="text-amber-400" />
          J.A.R.V.I.S. ONLINE // ALL SYSTEMS NOMINAL
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="max-w-4xl text-balance text-4xl font-extrabold uppercase tracking-wider leading-[1.08] sm:text-6xl md:text-7xl"
        >
          I AM <span className="text-gradient">RUSIRA SANDUL</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-lg text-zinc-300 sm:mt-5 sm:text-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400/90 sm:text-sm">
            [ACTIVE PROTOCOL]
          </span>
          <span>Engineering next-gen</span>
          <span className="inline-flex h-7 items-center overflow-hidden sm:h-8">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentFocus}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="font-display text-base font-bold uppercase tracking-wider text-arc sm:text-xl"
              >
                {FOCUS_AREAS[currentFocus]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-5 max-w-2xl text-balance text-base leading-relaxed text-zinc-300 sm:mt-6 sm:text-lg"
        >
          A Computer Science &amp; Physical Science double-degree engineer forging high-velocity
          systems at the intersection of <span className="font-semibold text-amber-300">Artificial Intelligence</span>,{' '}
          <span className="font-semibold text-red-400">Full-Stack Architecture</span>, and{' '}
          <span className="font-semibold text-cyan-300">Cyber Defense</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <button onClick={() => scrollToSection('projects')} className="btn-primary">
            Deploy Armory
            <ArrowUpRight size={17} />
          </button>
          <button onClick={() => scrollToSection('contact')} className="btn-ghost">
            Open Comm Link
          </button>
          <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Download size={16} />
            Stark Dossier (CV)
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-8 flex items-center gap-3"
        >
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="grid h-11 w-11 place-items-center rounded-full border border-cyan-400/25 bg-ink-900/70 text-cyan-300 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-red-600/20 hover:text-amber-300 hover:shadow-glow-sm"
            >
              <Icon size={19} />
            </a>
          ))}
        </motion.div>

        {/* Stark HUD Telemetry Readout Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 grid w-full max-w-2xl grid-cols-3 divide-x divide-cyan-400/20 rounded-2xl glass py-4 sm:mt-14 sm:py-5"
        >
          {STATS.map((s) => (
            <div key={s.label} className="px-2 sm:px-4">
              <div className="font-mono text-[10px] tracking-widest text-cyan-400/80">
                // {s.code}
              </div>
              <div className="mt-0.5 font-display text-xl font-extrabold text-amber-300 sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400 sm:text-xs">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <button
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-cyan-400 transition-colors hover:text-amber-300 md:block"
      >
        <ArrowDown size={22} />
      </button>
    </section>
  );
};

export default Hero;
