import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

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
    <footer className="border-t border-white/[0.08] bg-ink-950 pt-16 pb-10">
      <div className="container-width px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-ink-900 font-serif text-lg font-semibold text-zinc-100">
                RS
              </span>
              <div>
                <div className="text-base font-semibold text-zinc-100">Rusira Sandul</div>
                <div className="text-xs text-zinc-500">
                  Software Engineer · Colombo, Sri Lanka
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500">
              Engineering scalable full-stack platforms, distributed services, and applied AI
              systems — grounded in Computer Science and Physical Science.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 transition-colors hover:border-accent/50 hover:text-accent-light"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><FooterLink href="#about">Profile</FooterLink></li>
              <li><FooterLink href="#experience">Experience</FooterLink></li>
              <li><FooterLink href="#projects">Selected Work</FooterLink></li>
              <li><FooterLink href="#education">Education</FooterLink></li>
              <li><FooterLink href="#skills">Expertise</FooterLink></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Direct Access
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/coffeewithme"
                  className="text-zinc-500 transition-colors hover:text-accent-light"
                >
                  Schedule a Coffee
                </Link>
              </li>
              <li>
                <button
                  onClick={openAssistant}
                  className="text-left text-zinc-500 transition-colors hover:text-accent-light"
                >
                  AI Portfolio Concierge
                </button>
              </li>
              <li>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 transition-colors hover:text-accent-light"
                >
                  Curriculum Vitae
                </a>
              </li>
              <li><FooterLink href="#contact">Contact</FooterLink></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>© {currentYear} Rusira Sandul. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-zinc-400 transition-colors hover:border-accent/40 hover:text-accent-light"
          >
            Back to top
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-zinc-500 transition-colors hover:text-accent-light">
    {children}
  </a>
);

export default Footer;
