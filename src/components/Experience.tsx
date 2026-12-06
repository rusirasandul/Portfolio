import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Award, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';

interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  type?: string;
  location?: string;
  description: string;
  skills?: string[];
}

const PROFESSIONAL_DATA: ExperienceItem[] = [
  {
    id: 1,
    role: 'Associate Software Engineer',
    company: 'Elegant Capitals',
    period: 'Jul 2025 — Present',
    type: 'Full-Time',
    location: 'Nugegoda · Hybrid',
    description:
      'Designing and building modern full-stack web applications, scalable frontend architectures, and data-driven digital platforms.',
    skills: ['Full-Stack Development', 'React & TypeScript', 'System Architecture'],
  },
  {
    id: 2,
    role: 'Software Engineer',
    company: 'BreachWall',
    period: 'Jan 2025 — 2025',
    type: 'Past Role',
    location: 'Colombo · Hybrid',
    description:
      'Contributed to core SaaS platform architecture, translating client security and operational requirements into production software services.',
    skills: ['SaaS Architecture', 'Full-Stack Engineering', 'Security Systems'],
  },
  {
    id: 3,
    role: 'Digital Marketing & Web Intern',
    company: 'Procons Academy',
    period: 'Jun 2025 — Aug 2025',
    type: 'Internship',
    location: 'Colombo · Hybrid',
    description:
      'Contributed to web platform enhancements and structured digital outreach campaigns across academic programs.',
    skills: ['Web Development', 'Content Strategy', 'Analytics'],
  },
];

const VOLUNTEERING_DATA: ExperienceItem[] = [
  {
    id: 1,
    role: 'Chairperson',
    company: 'IEEE Computer Society — USJ Student Branch',
    period: 'Feb 2026 — Present',
    description:
      'Directing strategic technical programs, industry workshops, and engineering initiatives for the university computing community.',
  },
  {
    id: 2,
    role: 'University Ambassador',
    company: 'G17 Global',
    period: 'Jul 2025 — Present',
    description:
      'Representing the University of Sri Jayewardenepura on Industry, Innovation, and Infrastructure (UN SDG 9).',
  },
  {
    id: 3,
    role: 'Treasurer — Aurora 2026',
    company: 'Computer Science Association (USJ)',
    period: 'Nov 2025 — Present',
    description:
      'Overseeing financial governance, sponsorship allocation, and budgeting for the flagship Aurora 2026 computer science conference.',
  },
  {
    id: 4,
    role: 'Co-Chairperson',
    company: 'AlgoArena 1.0',
    period: 'Aug 2025 — Jan 2026',
    description:
      'Co-led the organizing committee for an inter-university competitive programming and algorithms championship.',
  },
  {
    id: 5,
    role: 'Project Chairperson',
    company: 'Beauty of Cloud 1.0 (IEEE CS — USJ)',
    period: 'Feb 2025 — Aug 2025',
    description:
      'Spearheaded a multi-session cloud computing initiative featuring hands-on workshops and technical curriculum delivery.',
  },
  {
    id: 6,
    role: 'Head of Finance — 4score 7.0',
    company: 'Rotaract Club of USJ',
    period: 'Mar 2025 — May 2025',
    description:
      'Managed financial planning, budgeting, and transparent reporting for a flagship university project.',
  },
  {
    id: 7,
    role: 'Executive Member',
    company: 'Leo Club of USJ',
    period: 'Oct 2025 — Present',
    description:
      'Supporting community development programs and student leadership initiatives.',
  },
];

const LedgerList: React.FC<{ data: ExperienceItem[] }> = ({ data }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.3 }}
    className="divide-y divide-white/[0.08] border-y border-white/[0.08]"
  >
    {data.map((item, i) => (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: i * 0.04 }}
        className="group grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-white/[0.015] sm:px-4 md:grid-cols-12 md:gap-8"
      >
        {/* Period & Meta */}
        <div className="md:col-span-3">
          <div className="font-mono text-xs text-accent-light">{item.period}</div>
          {item.location && (
            <div className="mt-1.5 inline-flex items-center gap-1 text-xs text-zinc-500">
              <MapPin size={11} />
              {item.location}
            </div>
          )}
        </div>

        {/* Role & Company */}
        <div className="md:col-span-4">
          <h3 className="text-lg font-semibold text-zinc-100 transition-colors group-hover:text-accent-light">
            {item.role}
          </h3>
          <div className="mt-1 text-sm font-medium text-zinc-400">{item.company}</div>
          {item.type && (
            <span className="mt-2.5 inline-block rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              {item.type}
            </span>
          )}
        </div>

        {/* Summary & Skills */}
        <div className="md:col-span-5">
          <p className="text-sm leading-relaxed text-zinc-400">{item.description}</p>
          {item.skills && (
            <div className="mt-4 flex flex-wrap gap-2">
              {item.skills.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    ))}
  </motion.div>
);

const TABS = [
  { id: 'professional', label: 'Industry Experience', count: PROFESSIONAL_DATA.length, icon: Briefcase },
  { id: 'volunteer', label: 'Leadership & Governance', count: VOLUNTEERING_DATA.length, icon: Award },
] as const;

const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'professional' | 'volunteer'>('professional');

  return (
    <section id="experience" className="section section-divider relative">
      <div className="container-width">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="02"
            eyebrow="Career & Leadership"
            title={
              <>
                Professional <span className="serif-italic font-normal text-[1.08em]">trajectory.</span>
              </>
            }
            description="Engineering roles and executive appointments across industry and academia."
          />

          <div className="mb-14 inline-flex w-full rounded-full border border-white/[0.1] bg-ink-900 p-1 sm:w-auto">
            {TABS.map(({ id, label, count, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`relative z-10 inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:flex-initial sm:px-5 ${
                  activeTab === id ? 'text-ink-950 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {activeTab === id && (
                  <motion.span
                    layoutId="exp-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-light to-accent"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
                  />
                )}
                <Icon size={14} className="relative z-10" />
                <span className="relative z-10">{label}</span>
                <span
                  className={`relative z-10 font-mono text-[10px] ${
                    activeTab === id ? 'text-ink-950/75' : 'text-zinc-500'
                  }`}
                >
                  ({count})
                </span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'professional' ? (
            <LedgerList key="professional" data={PROFESSIONAL_DATA} />
          ) : (
            <LedgerList key="volunteer" data={VOLUNTEERING_DATA} />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Experience;
