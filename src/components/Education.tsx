import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import SectionHeading from './SectionHeading';

const EDUCATION_DATA = [
  {
    id: 1,
    num: '01',
    school: 'University of Westminster',
    sub: 'Informatics Institute of Technology (IIT)',
    degree: 'BSc (Hons) in Computer Science',
    period: '2023 — 2027',
    status: 'Honours Candidate',
    description:
      'Specialized curriculum in software architecture, enterprise full-stack engineering, concurrent programming, and machine learning.',
    activities: 'IEEE Computer Society · IEEE Robotics & Automation Society',
    skills: ['Software Architecture', 'Spring', 'Angular', 'Node.js', 'OOP'],
  },
  {
    id: 2,
    num: '02',
    school: 'University of Sri Jayewardenepura',
    sub: 'Faculty of Applied Sciences',
    degree: 'BSc in Physical Science',
    period: '2024 — 2027',
    status: 'Undergraduate',
    description:
      'Concurrent degree establishing deep analytical rigor in Pure & Applied Mathematics, Physics, and Statistical Inference.',
    activities: 'Chairperson, IEEE CS Student Branch · CS Association · Astro Club',
    skills: ['Applied Mathematics', 'Statistical Modeling', 'Physics', 'C++'],
  },
  {
    id: 3,
    num: '03',
    school: 'Rahula College, Matara',
    sub: 'G.C.E. Advanced Level — Physical Science Stream',
    degree: 'Primary & Secondary Education',
    period: '2007 — 2021',
    status: 'Graduated',
    description:
      'Strong foundation in Combined Mathematics, Physics, and Chemistry alongside competitive athletics and student leadership.',
    activities: 'Science Society · Scout Troop · First XI Cricket & Football',
    skills: ['Combined Mathematics', 'Physics', 'Chemistry'],
  },
];

const Education: React.FC = () => {
  return (
    <section id="education" className="section section-divider relative">
      <div className="container-width">
        <SectionHeading
          index="04"
          eyebrow="Academic Credentials"
          title={
            <>
              Dual-degree <span className="serif-italic font-normal text-[1.08em]">scholarship.</span>
            </>
          }
          description="Pursuing two concurrent Bachelor of Science degrees across Computer Science and Physical Science."
        />

        {/* 3-Column Architectural Academic Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EDUCATION_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass glass-hover flex flex-col justify-between rounded-3xl p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent-light">{item.period}</span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {item.status}
                  </span>
                </div>

                <div className="mt-6 flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent-light">
                    <GraduationCap size={17} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug text-zinc-100">
                      {item.degree}
                    </h3>
                    <div className="mt-1 text-sm font-medium text-accent-light">
                      {item.school}
                    </div>
                    {item.sub && (
                      <div className="mt-0.5 text-xs text-zinc-500">{item.sub}</div>
                    )}
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span key={skill} className="chip !text-[11px]">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2 border-t border-white/[0.06] pt-4 text-xs text-zinc-500">
                <BookOpen size={13} className="mt-0.5 shrink-0 text-accent" />
                <span>{item.activities}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
