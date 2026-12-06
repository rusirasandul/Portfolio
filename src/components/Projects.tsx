import React from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

interface FlagshipProject {
  id: number;
  num: string;
  category: string;
  title: string;
  highlight?: string;
  tech: string[];
  description: string;
  architecture: string;
  links: { github: string; live: string };
}

interface ArchiveProject {
  id: number;
  year: string;
  title: string;
  desc: string;
  tech: string[];
  link: string;
}

const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 1,
    num: '01',
    category: 'Distributed Systems',
    title: 'Enterprise Event Management Platform',
    highlight: '5,000+ Concurrent Users',
    tech: ['Java 21', 'Spring Boot 3.2', 'Apache Kafka', 'Redis', 'PostgreSQL', 'Microservices'],
    description:
      'A high-throughput, event-driven platform engineered for large-scale conferences and ticketing. Combines asynchronous message streaming via Apache Kafka, sub-millisecond state caching in Redis, and cryptographic QR check-in validation.',
    architecture: 'Event-Driven Microservices',
    links: { github: 'https://github.com/rusirasandul', live: '#' },
  },
  {
    id: 2,
    num: '02',
    category: 'Full-Stack Platform',
    title: 'UniSync — Campus Digital Ecosystem',
    highlight: 'CodeSprint X Semifinalist',
    tech: ['React', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'Microservices'],
    description:
      'An integrated academic collaboration and campus-life platform connecting university cohorts, societies, and events. Recognized as a Semifinalist at IIT CodeSprint X and actively evolving toward a modular service architecture.',
    architecture: 'Modular Full-Stack Web Application',
    links: { github: 'https://github.com/rusirasandul', live: '#' },
  },
  {
    id: 3,
    num: '03',
    category: 'Scientific Computing & ML',
    title: 'Epidemiological SIR Forecasting Engine',
    highlight: 'Research & Simulation',
    tech: ['Python', 'Flask', 'SciPy', 'Machine Learning', 'Differential Modeling'],
    description:
      'An end-to-end epidemiological modeling suite forecasting avian disease transmission trajectories using compartmental SIR differential equations, paired with a CLI simulator and real-time interactive Flask visualization dashboard.',
    architecture: 'Mathematical Modeling + Web Analytics',
    links: { github: 'https://github.com/rusirasandul', live: '#' },
  },
  {
    id: 4,
    num: '04',
    category: 'Applied Machine Learning',
    title: 'Luna Rest — Predictive Sleep Analytics',
    highlight: 'Wearable AI Integration',
    tech: ['Machine Learning', 'React', 'Spring Boot', 'Wearable Telemetry'],
    description:
      'A predictive wellness platform designed for university students, scoring sleep quality on a calibrated 1–10 index from biometric signals and generating personalized study-and-recovery schedules.',
    architecture: 'Predictive ML Pipeline + Full-Stack App',
    links: { github: 'https://github.com/rusirasandul', live: '#' },
  },
];

const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 5,
    year: '2025',
    title: "J'Pythors NLP & Data Analytics",
    desc: 'Sentiment & NLP case study utilizing Hugging Face transformers and Plotly Dash.',
    tech: ['Python', 'Pandas', 'Hugging Face', 'Dash'],
    link: 'https://github.com/rusirasandul/J-Pythors-',
  },
  {
    id: 6,
    year: '2024',
    title: 'Real-Time Event Ticketing Engine',
    desc: 'Concurrent ticket allocation simulation implementing the Producer–Consumer pattern.',
    tech: ['Java', 'Angular', 'Multithreading'],
    link: 'https://github.com/rusirasandul/Real-Time-Ticket-management-Syatem',
  },
  {
    id: 7,
    year: '2024',
    title: 'Aviation Seat & Manifest Manager',
    desc: 'Object-oriented Java CLI suite for seat reservation and flight manifest persistence.',
    tech: ['Java', 'OOP', 'File I/O'],
    link: 'https://github.com/rusirasandul/Plane-Manegement-IIT',
  },
  {
    id: 8,
    year: '2024',
    title: 'Sustainable Energy Portal',
    desc: 'Collaborative web experience highlighting clean-energy initiatives and solutions.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    link: 'https://github.com/rusirasandul/Shop-Website',
  },
  {
    id: 9,
    year: '2023',
    title: 'Academic Progression Predictor',
    desc: 'Rule-based Python utility evaluating university credit progression outcomes.',
    tech: ['Python', 'Validation Logic'],
    link: 'https://github.com/rusirasandul',
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="section section-divider relative">
      <div className="container-width">
        <SectionHeading
          index="03"
          eyebrow="Selected Work"
          title={
            <>
              Featured <span className="serif-italic font-normal text-[1.08em]">case studies.</span>
            </>
          }
          description="Production architectures, scientific simulations, and full-stack platforms designed from the ground up."
        />

        {/* Editorial Full-Width Case-Study Cards */}
        <div className="space-y-6">
          {FLAGSHIP_PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group glass glass-hover rounded-3xl p-7 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                {/* Left Column: Index, Category, Title, Links */}
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-serif text-2xl font-semibold text-accent">
                      {project.num}
                    </span>
                    <span className="h-px w-6 bg-white/15" />
                    <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                      {project.category}
                    </span>
                    {project.highlight && (
                      <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] text-accent-light">
                        {project.highlight}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-accent-light">
                    {project.title}
                  </h3>

                  <div className="mt-2 font-mono text-xs text-zinc-500">
                    {project.architecture}
                  </div>

                  <div className="mt-6 flex items-center gap-5">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-200 transition-colors hover:text-accent-light"
                    >
                      <Github size={15} />
                      Source Code
                    </a>
                    {project.links.live !== '#' && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-accent-light transition-colors hover:text-white"
                      >
                        Live Preview
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: Narrative & Tech Stack */}
                <div className="lg:col-span-7 lg:border-l lg:border-white/[0.07] lg:pl-9">
                  <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Sleek Tabular Engineering Archive */}
        <div className="mt-20">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
              Additional Engineering Archive
            </h3>
            <a
              href="https://github.com/rusirasandul"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent-light hover:underline"
            >
              View full GitHub profile <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {ARCHIVE_PROJECTS.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-center gap-3 py-4 transition-colors hover:bg-white/[0.02] sm:px-3 md:grid-cols-12 md:gap-6"
              >
                <span className="font-mono text-xs text-zinc-500 md:col-span-1">
                  {item.year}
                </span>
                <span className="font-medium text-zinc-200 transition-colors group-hover:text-accent-light md:col-span-4">
                  {item.title}
                </span>
                <span className="text-sm text-zinc-500 md:col-span-4 line-clamp-1">
                  {item.desc}
                </span>
                <div className="flex items-center justify-between gap-2 md:col-span-3 md:justify-end">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-zinc-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-light"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
