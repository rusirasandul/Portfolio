import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Globe, ShieldCheck, ArrowUpRight, Download, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';

const FOCUS_LIST = [
  'Full-Stack Mark-Series Architecture',
  'AI / Neural Network Integration (J.A.R.V.I.S. Core)',
  'Cyber Defense & Threat Countermeasures',
  'Network Routing Protocols (OSPF, RIP)',
  'Interactive Simulation & Game Engines',
];

const DNA_CARDS = [
  { icon: Code2, code: 'MOD-01', title: 'Core Reactor Stack', desc: 'Python, Java, Spring Boot, MERN', color: 'text-amber-400' },
  { icon: Cpu, code: 'MOD-02', title: 'Neural Systems', desc: 'AI & Machine Learning', color: 'text-cyan-400' },
  { icon: Globe, code: 'MOD-03', title: 'HUD Interfaces', desc: 'High-Velocity React Systems', color: 'text-red-400' },
  { icon: ShieldCheck, code: 'MOD-04', title: 'Defense Grid', desc: 'Cyber Security & Encryption', color: 'text-amber-300' },
];

const CV_URL =
  'https://drive.google.com/file/d/1fKUmOiahHyCtY5J0KmwEKH05yOmuFUSd/view?usp=sharing';

const About: React.FC = () => {
  return (
    <section id="about" className="section relative">
      <div className="container-width">
        <SectionHeading
          eyebrow="Pilot Dossier // Mark LXXXV"
          title={<>Engineered with <span className="text-gradient">Stark Precision</span></>}
          description="Fusing advanced software engineering with applied physics and mathematics through a concurrent double-degree protocol."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left: Armored HUD Portrait + Active Subsystems */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="group relative">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-red-600/40 via-amber-400/25 to-cyan-400/30 opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative overflow-hidden rounded-3xl border border-cyan-400/35 bg-ink-850 shadow-card">
                {/* Top HUD Target Reticle Overlay */}
                <div className="pointer-events-none absolute inset-x-4 top-3 z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-cyan-300/90">
                  <span className="rounded bg-ink-950/75 px-2 py-0.5 border border-cyan-400/30">
                    ID // RUSIRA.S
                  </span>
                  <span className="rounded bg-ink-950/75 px-2 py-0.5 border border-amber-400/30 text-amber-300">
                    CLEARANCE: LVL-10
                  </span>
                </div>

                <img
                  src="/assets/images/profile.png"
                  alt="Rusira Sandul"
                  className="aspect-[4/5] w-full object-cover"
                  onError={(e) => {
                    const t = e.target as HTMLImageElement;
                    t.src =
                      'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect fill="%23090c15" width="400" height="500"/><circle cx="200" cy="220" r="70" fill="none" stroke="%2300f0ff" stroke-width="3"/><text x="50%" y="78%" fill="%23fbbf24" font-size="20" text-anchor="middle" font-family="Orbitron, Arial">RUSIRA SANDUL</text></svg>';
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />

                {/* Bottom HUD Telemetry Bar */}
                <div className="absolute inset-x-4 bottom-3 z-10 flex items-center justify-between font-mono text-[10px] text-cyan-300/80">
                  <span>SUIT INTEGRITY: 100%</span>
                  <span className="text-amber-300">ARC CORE: ONLINE</span>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-amber-300">
                  <Zap size={16} className="text-cyan-400" />
                  Active Subsystems
                </h3>
                <span className="font-mono text-[10px] text-cyan-400">SYS.OK</span>
              </div>
              <ul className="space-y-3">
                {FOCUS_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-zinc-200">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-cyan-400 shadow-[0_0_8px_#00f0ff]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Stark Dossier Narrative + Armor Modules */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col"
          >
            <div className="glass rounded-3xl p-6 sm:p-8 space-y-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              <div className="flex items-center justify-between border-b border-cyan-400/20 pb-3 font-mono text-xs text-cyan-400">
                <span>// BIOMETRIC &amp; ACADEMIC LOG</span>
                <span className="text-amber-400">STARK ARCHIVES</span>
              </div>
              <p>
                I am a <span className="font-semibold text-white">Computer Science undergraduate</span> operating on a
                rare <span className="font-semibold text-amber-300">dual-reactor academic protocol</span> — simultaneously reading
                for a <span className="font-semibold text-cyan-300">BSc (Hons) in Computer Science</span> at the University of
                Westminster and a <span className="font-semibold text-cyan-300">BSc in Physical Science</span> at the
                University of Sri Jayewardenepura.
              </p>
              <p>
                Like Tony Stark in the workshop, my obsession is <span className="font-semibold text-white">engineering solutions</span> to high-complexity problems.
                Grounded in heavy-duty languages like Python and Java, I continuously iterate on next-generation prototypes in{' '}
                <span className="font-semibold text-amber-300">Artificial Intelligence, Machine Learning</span>, and{' '}
                <span className="font-semibold text-red-400">Cyber Defense</span>.
              </p>
              <p>
                I don&apos;t just write code — I architect resilient systems, lead high-impact engineering teams, and build technology designed to leave a mark.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary">
                Initiate Comm Link
                <ArrowUpRight size={17} />
              </a>
              <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Download size={16} />
                Download Dossier (CV)
              </a>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DNA_CARDS.map(({ icon: Icon, code, title, desc, color }) => (
                <div
                  key={title}
                  className="glass glass-hover group rounded-2xl p-5"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-400/25 bg-cyan-400/[0.06]">
                      <Icon size={20} className={color} />
                    </div>
                    <span className="font-mono text-[10px] tracking-widest text-cyan-400/70">
                      // {code}
                    </span>
                  </div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                    {title}
                  </h4>
                  <p className="mt-1 text-sm text-zinc-400">{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
