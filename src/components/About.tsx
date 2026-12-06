import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Cpu, ShieldCheck, Network } from 'lucide-react';
import SectionHeading from './SectionHeading';

const PILLARS = [
  {
    num: '01',
    icon: Layers,
    title: 'Full-Stack & Distributed Architecture',
    desc: 'Designing fault-tolerant microservices, event-driven backends, and responsive web interfaces using Java, Spring Boot, React, TypeScript, and Kafka.',
    tags: ['Spring Boot', 'React', 'Kafka', 'Redis'],
  },
  {
    num: '02',
    icon: Cpu,
    title: 'Applied AI & Scientific Modeling',
    desc: 'Combining mathematical rigor from Physical Science with machine learning and statistical modeling to solve predictive, real-world challenges.',
    tags: ['Python', 'Machine Learning', 'NLP', 'SciPy'],
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Cybersecurity & Resilient Systems',
    desc: 'Building security-first SaaS systems with strong authentication, fraud-resistant verification flows, and sound network engineering principles.',
    tags: ['Application Security', 'OSPF / RIP', 'SaaS'],
  },
  {
    num: '04',
    icon: Network,
    title: 'Technical Leadership & Delivery',
    desc: 'Leading engineering teams, university technical chapters, and national-scale conferences from initial architecture through execution.',
    tags: ['IEEE CS Chair', 'Agile Delivery', 'Mentorship'],
  },
];

const METRICS = [
  { value: '2', label: 'Concurrent BSc Degrees', sub: 'Computer Science & Physical Science' },
  { value: '10+', label: 'Engineered Systems', sub: 'Enterprise, AI/ML & Research' },
  { value: '7+', label: 'Leadership Appointments', sub: 'IEEE, G17 Global & University' },
];

const About: React.FC = () => {
  return (
    <section id="about" className="section section-divider relative">
      <div className="container-width">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="01"
                eyebrow="Profile & Philosophy"
                title={
                  <>
                    Where rigorous science meets{' '}
                    <span className="serif-italic font-normal text-[1.08em]">
                      modern engineering.
                    </span>
                  </>
                }
              />

              <div className="space-y-5 text-base leading-relaxed text-zinc-400">
                <p>
                  My academic and professional trajectory is defined by an uncommon intersection:
                  pursuing a <span className="text-zinc-100">BSc (Hons) in Computer Science</span> at
                  the University of Westminster alongside a{' '}
                  <span className="text-zinc-100">BSc in Physical Science</span> (Mathematics &amp;
                  Physics) at the University of Sri Jayewardenepura.
                </p>
                <p>
                  This dual foundation shapes how I build software — pairing analytical first
                  principles with pragmatic, production-ready engineering across distributed backend
                  services, modern web platforms, and intelligent systems.
                </p>
              </div>

              {/* Clean Metric Ledger */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-8">
                {METRICS.map((m) => (
                  <div key={m.label}>
                    <div className="font-serif text-3xl font-semibold text-accent-light sm:text-4xl">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-zinc-200">{m.label}</div>
                    <div className="mt-0.5 text-[11px] text-zinc-500">{m.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 2x2 Architectural Bento Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PILLARS.map(({ num, icon: Icon, title, desc, tags }, i) => (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="glass glass-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7"
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.02] text-accent">
                        <Icon size={19} />
                      </span>
                      <span className="font-mono text-xs text-zinc-500">{num}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-100">{title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{desc}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
