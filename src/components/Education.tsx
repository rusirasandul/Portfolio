import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen, Cpu } from 'lucide-react';
import SectionHeading from './SectionHeading';

const EDUCATION_DATA = [
  {
    id: 1,
    mark: 'MK-III // PRIMARY REACTOR',
    school: 'University of Westminster',
    sub: 'Affiliated with IIT Campus',
    degree: 'BSc (Hons) in Computer Science',
    period: 'Sep 2023 — Apr 2027',
    status: 'ACTIVE // READING',
    description:
      'Primary specialized engineering degree focusing on Software Architecture, Full-Stack Systems, and Data Science.',
    activities: 'IEEE Computer Society, IEEE Robotics & Automation Society',
    skills: ['Angular', 'C#', 'Node.js', 'Spring Framework', 'UML'],
  },
  {
    id: 2,
    mark: 'MK-II // CONCURRENT REACTOR',
    school: 'University of Sri Jayewardenepura',
    sub: 'Faculty of Applied Sciences',
    degree: 'BSc in Physical Science',
    period: 'Feb 2024 — Feb 2027',
    status: 'ACTIVE // READING',
    description:
      'Concurrent degree forging a rigorous foundation in Pure & Applied Mathematics, Physics, and Statistical Modeling.',
    activities: 'IEEE Student Branch, Astro Club, CS Association',
    skills: ['Applied Math', 'C++', 'Statistical Analysis', 'Physics'],
  },
  {
    id: 3,
    mark: 'MK-I // ORIGIN CORE',
    school: 'Rahula College',
    sub: 'Matara',
    degree: 'Primary & Secondary Education',
    period: 'Jan 2007 — Aug 2021',
    status: 'COMPLETED',
    description: 'Foundation of scientific inquiry, physical sciences, and leadership excellence.',
    activities: 'Science Society, Scout Troop, Football Team, Cricket Team',
    skills: ['Chemistry', 'Physics', 'Combined Mathematics'],
  },
];

const Education: React.FC = () => {
  return (
    <section id="education" className="section relative">
      <div className="container-width max-w-4xl">
        <SectionHeading
          eyebrow="Academic Telemetry // Dual-Reactor Protocol"
          title={<>Double-Degree <span className="text-gradient">Engineering Path</span></>}
          description="Operating two concurrent university degrees in Computer Science and Physical Science simultaneously."
          align="center"
        />

        <div className="relative pl-8 sm:pl-0">
          {/* Glowing Arc-Cyan -> Stark Gold -> Crimson conduit line */}
          <div className="absolute left-[7px] top-2 h-full w-[2px] bg-gradient-to-b from-cyan-400 via-amber-400 to-red-600/30 shadow-[0_0_12px_rgba(0,240,255,0.6)] sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-8">
            {EDUCATION_DATA.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`relative sm:flex sm:items-center sm:gap-8 ${isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                    }`}
                >
                  {/* Arc Reactor Node */}
                  <span className="absolute left-[-26px] top-6 grid h-5 w-5 place-items-center rounded-full border border-amber-400 bg-ink-950 shadow-[0_0_14px_#00f0ff] sm:left-1/2 sm:-translate-x-1/2">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                  </span>

                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5 }}
                    className="glass glass-hover w-full rounded-2xl p-6 sm:w-[calc(50%-2rem)]"
                  >
                    <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-cyan-400/80">
                      <span className="inline-flex items-center gap-1">
                        <Cpu size={11} className="text-amber-400" />
                        {item.mark}
                      </span>
                      <span className="rounded border border-amber-400/40 bg-red-600/20 px-2 py-0.5 text-amber-300">
                        {item.status}
                      </span>
                    </div>

                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-300">
                        <Calendar size={13} className="text-cyan-400" />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                      {item.school}
                    </h3>
                    {item.sub && <p className="font-mono text-xs text-zinc-400">{item.sub}</p>}
                    <p className="mt-1 font-display text-sm font-semibold text-cyan-300">
                      {item.degree}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span key={skill} className="chip">{skill}</span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-start gap-2 border-t border-cyan-400/15 pt-4 font-mono text-xs text-zinc-400">
                      <BookOpen size={13} className="mt-0.5 shrink-0 text-amber-400" />
                      <span>{item.activities}</span>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-300/80">
          <GraduationCap size={18} className="text-amber-400" />
          <span>// CONTINUOUSLY UPGRADING SUIT TELEMETRY &amp; KNOWLEDGE BASE</span>
        </div>
      </div>
    </section>
  );
};

export default Education;
