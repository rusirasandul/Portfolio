import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { IronManHelmetIcon } from './StarkHud';

const CV_URL =
  'https://drive.google.com/file/d/1fKUmOiahHyCtY5J0KmwEKH05yOmuFUSd/view?usp=sharing';

const SOCIALS = [
  { href: 'https://github.com/rusirasandul', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/rusira-sandul-b6bb87292', icon: Linkedin, label: 'LinkedIn' },
  { href: 'mailto:rusirasandulhw@gmail.com', icon: Mail, label: 'Email' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const openAssistant = () => {
    const btn = document.querySelector(
      'button[aria-label="Toggle Jarvis"]'
    ) as HTMLButtonElement | null;
    btn?.click();
  };

  return (
    <footer className="relative border-t border-cyan-400/20 bg-ink-950/80 pt-16 pb-8">
      <div className="container-width px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-amber-400/50 bg-gradient-to-br from-red-600 via-red-800 to-ink-900 shadow-glow-sm">
                <IronManHelmetIcon size={24} />
              </span>
              <div>
                <span className="font-display text-base font-bold uppercase tracking-wider text-white">
                  Rusira Sandul
                </span>
                <div className="font-mono text-[10px] tracking-widest text-cyan-400">
                  STARK INDUSTRIES // MARK LXXXV
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Software Engineer &amp; Dual-Degree Undergraduate (Westminster CS + USJ Physical Science).
              Forging AI-powered architectures and next-generation cyber defense systems.
            </p>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cyan-400/25 bg-cyan-400/[0.05] text-cyan-300 transition-all hover:-translate-y-1 hover:border-amber-400 hover:text-amber-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-display text-xs font-bold uppercase tracking-widest text-amber-400">
              // Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              <li><FooterLink href="#about">Pilot Dossier</FooterLink></li>
              <li><FooterLink href="#projects">Hall of Armor</FooterLink></li>
              <li><FooterLink href="#achievements">Satellite Feed</FooterLink></li>
              <li>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 transition-colors hover:text-cyan-300"
                >
                  Download Dossier (CV)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-xs font-bold uppercase tracking-widest text-amber-400">
              // Subsystems
            </h3>
            <ul className="space-y-3 text-sm">
              <li><FooterLink href="#skills">Technical Arsenal</FooterLink></li>
              <li>
                <button
                  onClick={openAssistant}
                  className="text-left text-zinc-400 transition-colors hover:text-cyan-300"
                >
                  Summon J.A.R.V.I.S. AI
                </button>
              </li>
              <li><FooterLink href="/coffeewithme">Stark Café Briefing</FooterLink></li>
              <li><FooterLink href="#contact">Direct Comm Link</FooterLink></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cyan-400/15 pt-8 font-mono text-xs text-zinc-500 sm:flex-row">
          <p>© {currentYear} RUSIRA SANDUL // POWERED BY ARC REACTOR TELEMETRY.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/[0.06] px-4 py-2 text-cyan-300 transition-all hover:border-amber-400 hover:text-amber-300"
          >
            ENGAGE THRUSTERS (TOP)
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-zinc-400 transition-colors hover:text-cyan-300">
    {children}
  </a>
);

export default Footer;
