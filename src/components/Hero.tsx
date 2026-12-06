import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter, ArrowUpRight, Coffee, FileText, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const SOCIALS = [
  { icon: Github, href: 'https://github.com/rusirasandul', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/rusira-sandul-b6bb87292', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:rusirasandulhw@gmail.com', label: 'Email' },
  { icon: Twitter, href: 'https://x.com/RusiraS64320', label: 'X' },
];

const CV_URL =
  'https://drive.google.com/file/d/1fKUmOiahHyCtY5J0KmwEKH05yOmuFUSd/view?usp=sharing';

const HIGHLIGHTS = [
  { label: 'Current Position', value: 'Associate Software Engineer · Elegant Capitals' },
  { label: 'Academic Track', value: 'Dual BSc Honours (CS & Physical Science)' },
  { label: 'Leadership', value: 'Chair · IEEE Computer Society (USJ)' },
  { label: 'Core Focus', value: 'Distributed Systems, AI/ML & Security' },
];

const Hero = () => {
  const scrollToSection = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-20 sm:px-10 lg:px-12">
      {/* Subtle architectural background grid & warm ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-faint bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_35%,#000_45%,transparent_100%)]" />
        <div className="absolute right-[10%] top-[12%] h-[420px] w-[420px] rounded-full bg-accent/[0.07] blur-[140px]" />
      </div>

      <div className="container-width w-full">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-7 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.025] px-4 py-1.5 text-xs text-zinc-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>Available for Software Engineering &amp; Research Opportunities</span>
              <span className="hidden text-zinc-600 sm:inline">·</span>
              <span className="hidden items-center gap-1 text-zinc-400 sm:inline-flex">
                <MapPin size={12} className="text-accent" /> Colombo, Sri Lanka
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06 }}
              className="text-balance text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl lg:text-[3.65rem] lg:leading-[1.1]"
            >
              Engineering resilient software with{' '}
              <span className="serif-italic font-normal text-[1.08em]">
                architectural clarity.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              I&apos;m <span className="font-medium text-zinc-100">Rusira Sandul</span> — an
              Associate Software Engineer specializing in scalable full-stack platforms,
              event-driven backend architecture, and applied machine learning. Currently building
              modern web systems at <span className="text-zinc-200">Elegant Capitals</span> while
              pursuing concurrent honours degrees in{' '}
              <span className="text-zinc-200">Computer Science</span> and{' '}
              <span className="text-zinc-200">Physical Science</span>.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <button onClick={() => scrollToSection('projects')} className="btn-primary">
                Explore Selected Work
                <ArrowUpRight size={16} />
              </button>
              <Link to="/coffeewithme" className="btn-ghost">
                <Coffee size={15} className="text-accent" />
                Schedule a Coffee
              </Link>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <FileText size={15} className="text-zinc-400" />
                Curriculum Vitae
              </a>
            </motion.div>

            {/* Understated Social Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/[0.07] pt-7"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                Connect
              </span>
              <div className="flex items-center gap-4">
                {SOCIALS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition-colors hover:text-accent-light"
                  >
                    <Icon size={15} />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Portrait & Executive Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="glass overflow-hidden rounded-3xl p-4 sm:p-5">
              <div className="relative overflow-hidden rounded-2xl bg-ink-900">
                <img
                  src="/assets/images/profile.png"
                  alt="Rusira Sandul"
                  className="aspect-[4/4.3] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                  onError={(e) => {
                    const t = e.target as HTMLImageElement;
                    t.src =
                      'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 430"><rect fill="%23131318" width="400" height="430"/><text x="50%" y="50%" fill="%23c9a96e" font-size="36" text-anchor="middle" font-family="Georgia, serif">RS</text></svg>';
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <div className="font-serif text-xl font-semibold text-white">
                      Rusira Sandul
                    </div>
                    <div className="text-xs text-zinc-300">
                      BSc (Hons) CS · BSc Physical Science
                    </div>
                  </div>
                  <span className="rounded-full border border-accent/40 bg-ink-950/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent-light backdrop-blur-md">
                    Colombo, LK
                  </span>
                </div>
              </div>

              {/* Structured Executive Ledger */}
              <div className="mt-4 divide-y divide-white/[0.06] px-1">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-xs"
                  >
                    <span className="font-mono uppercase tracking-wider text-zinc-500">
                      {item.label}
                    </span>
                    <span className="text-right font-medium text-zinc-200">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
