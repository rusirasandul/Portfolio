import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Cpu, Globe, Database, Layers, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

interface FlagshipProject {
  id: number;
  mark: string;
  title: string;
  status: string;
  role?: string;
  tech: string[];
  description: string;
  links: { github: string; live: string };
  icon: React.ReactNode;
}

interface ArchiveProject {
  id: number;
  mark: string;
  title: string;
  desc: string;
  tech: string[];
  link: string;
}

const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 1,
    mark: 'MARK LXXXV // DISTRIBUTED CORE',
    title: 'Enterprise Event Management System',
    status: 'Flagship',
    tech: ['Java 21', 'Spring Boot 3.2', 'Apache Kafka', 'Redis', 'PostgreSQL', 'Microservices'],
    description:
      'A production-grade distributed system engineered to sustain 5,000+ concurrent users. Event-driven architecture with Kafka for async processing, Redis for millisecond-latency caching, and a QR-based real-time check-in shield preventing fraud.',
    links: { github: '#', live: '#' },
    icon: <Cpu size={22} className="text-amber-400" />,
  },
  {
    id: 2,
    mark: 'MARK L // CAMPUS NEXUS',
    title: 'UniSync',
    role: 'CodeSprint X Semifinalist',
    status: 'In Dev',
    tech: ['React.js', 'Spring Boot', 'PostgreSQL', 'Microservices Planned'],
    description:
      'A comprehensive campus life platform connecting students. Selected as a Semifinalist at IIT\u2019s CodeSprint X. Transitioning from monolithic to microservice architecture to scale user interactions.',
    links: { github: '#', live: '#' },
    icon: <Globe size={22} className="text-cyan-400" />,
  },
  {
    id: 3,
    mark: 'MARK XLII // BIO-TELEMETRY',
    title: 'RIS Model Predicting Algorithm',
    status: 'Research',
    tech: ['Python', 'Flask', 'SciPy', 'Machine Learning', 'Data Modeling'],
    description:
      'An end-to-end epidemiological solution forecasting avian disease spread using the SIR model. Features a CLI predictor and a Flask HUD dashboard for real-time visualization of infection trajectories.',
    links: { github: '#', live: '#' },
    icon: <Database size={22} className="text-red-400" />,
  },
  {
    id: 4,
    mark: 'MARK VII // NEURAL REST',
    title: 'Luna Rest: Sleep Tracking System',
    status: 'AI / ML',
    tech: ['Machine Learning', 'React', 'Spring Boot', 'Wearable Integration'],
    description:
      'AI-powered platform predicting sleep quality (1\u201310 scale) for undergraduates. Integrates with wearables to deliver personalized recommendations and study schedule optimization.',
    links: { github: '#', live: '#' },
    icon: <Layers size={22} className="text-amber-300" />,
  },
];

const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 5,
    mark: 'MK-05',
    title: "J'Pythors Data Analytics",
    desc: 'NLP & Data Viz case study using Hugging Face models and Plotly Dash.',
    tech: ['Python', 'Pandas', 'NLP', 'Dash'],
    link: 'https://github.com/rusirasandul/J-Pythors-',
  },
  {
    id: 6,
    mark: 'MK-04',
    title: 'Real-Time Ticketing System',
    desc: 'Event ticketing simulation using the Producer-Consumer pattern.',
    tech: ['Java', 'Angular', 'Concurrency'],
    link: 'https://github.com/rusirasandul/Real-Time-Ticket-management-Syatem',
  },
  {
    id: 7,
    mark: 'MK-03',
    title: 'Plane Management System',
    desc: 'Java CLI application for booking seats and managing flight data.',
    tech: ['Java', 'OOP', 'File Handling'],
    link: 'https://github.com/rusirasandul/Plane-Manegement-IIT',
  },
  {
    id: 8,
    mark: 'MK-02',
    title: 'Personal Portfolio v1',
    desc: 'Responsive portfolio site built for the Client-Side Development module.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    link: 'https://github.com/rusirasandul/Portfolio',
  },
  {
    id: 9,
    mark: 'MK-01',
    title: 'Sustainable Energy Site',
    desc: 'Group project website focusing on eco-friendly energy solutions.',
    tech: ['HTML', 'CSS', 'JS'],
    link: 'https://github.com/rusirasandul/Shop-Website',
  },
  {
    id: 10,
    mark: 'MK-00',
    title: 'Academic Credit Predictor',
    desc: 'Python utility to calculate credits based on student marks.',
    tech: ['Python', 'Logic'],
    link: '#',
  },
];

const FlagshipCard: React.FC<{ project: FlagshipProject; index: number }> = ({
  project,
  index,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    className="group glass glass-hover relative overflow-hidden rounded-3xl p-7"
  >
    <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-red-600/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

    <div className="relative z-10">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-cyan-400/80">
        <span>// {project.mark}</span>
        <span className="text-amber-400">PWR: ONLINE</span>
      </div>

      <div className="mb-5 flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan-400/30 bg-cyan-400/[0.06] transition-colors group-hover:border-amber-400/60">
          {project.icon}
        </div>
        <span className="rounded-full border border-amber-400/45 bg-red-600/20 px-3 py-1 font-mono text-xs font-semibold text-amber-300">
          {project.role || project.status}
        </span>
      </div>

      <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white transition-colors group-hover:text-amber-300">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>

      <div className="mt-6 flex gap-5 border-t border-cyan-400/15 pt-5">
        <a
          href={project.links.github}
          className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider font-semibold text-cyan-300 transition-colors hover:text-amber-300"
        >
          <Github size={16} /> Blueprints (Code)
        </a>
        <a
          href={project.links.live}
          className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider font-semibold text-amber-300 transition-colors hover:text-cyan-300"
        >
          <ExternalLink size={16} /> Launch Suit
        </a>
      </div>
    </div>
  </motion.div>
);

const ArchiveCard: React.FC<{ project: ArchiveProject; index: number }> = ({
  project,
  index,
}) => (
  <motion.a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.05 }}
    className="group glass glass-hover flex flex-col rounded-2xl p-5"
  >
    <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-widest text-cyan-400/75">
      <span>// {project.mark}</span>
      <span className="text-amber-400/80">ARCHIVED</span>
    </div>
    <div className="mb-2 flex items-start justify-between gap-2">
      <h4 className="font-display text-sm font-bold uppercase tracking-wide text-zinc-100 transition-colors group-hover:text-amber-300">
        {project.title}
      </h4>
      <ArrowUpRight
        size={16}
        className="shrink-0 text-cyan-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-300"
      />
    </div>
    <p className="mb-4 line-clamp-2 text-sm text-zinc-400">{project.desc}</p>
    <div className="mt-auto flex flex-wrap gap-1.5">
      {project.tech.map((t) => (
        <span
          key={t}
          className="rounded-md border border-cyan-400/20 bg-cyan-400/[0.05] px-2 py-0.5 font-mono text-[11px] text-cyan-200"
        >
          {t}
        </span>
      ))}
    </div>
  </motion.a>
);

const Projects: React.FC = () => {
  return (
    <section id="projects" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-faint bg-[size:46px_46px] [mask-image:radial-gradient(ellipse_50%_40%_at_50%_0%,#000_60%,transparent_100%)] opacity-50" />

      <div className="container-width">
        <SectionHeading
          eyebrow="Hall of Armor // Deployed Systems"
          title={<>Mark-Series <span className="text-gradient">Suits &amp; Builds</span></>}
          description="Production-grade distributed architectures, neural algorithms, and Stark-level engineering prototypes."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {FLAGSHIP_PROJECTS.map((project, index) => (
            <FlagshipCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="my-12 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/35 to-amber-400/35" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-amber-400">
            // Mark I–VI Prototype Vault
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-amber-400/35 via-cyan-400/35 to-transparent" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ARCHIVE_PROJECTS.map((project, index) => (
            <ArchiveCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
