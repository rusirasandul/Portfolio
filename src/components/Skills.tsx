import { motion } from 'framer-motion';
import { Layout, Server, Database, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';

const SKILL_CATEGORIES = [
  {
    num: '01',
    title: 'Frontend & Interface Engineering',
    subtitle: 'Component architecture, motion systems, and accessible web applications',
    icon: Layout,
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Framer Motion',
      'Three.js',
      'Angular',
      'HTML5 & CSS3',
    ],
  },
  {
    num: '02',
    title: 'Backend & Distributed Systems',
    subtitle: 'Service-oriented backends, message streaming, and enterprise APIs',
    icon: Server,
    skills: [
      'Java',
      'Spring Boot',
      'Python',
      'Node.js',
      'NestJS',
      'Express',
      'C# / .NET',
      'Apache Kafka',
      'RESTful APIs',
    ],
  },
  {
    num: '03',
    title: 'Data Persistence & Caching',
    subtitle: 'Relational modeling, document stores, and low-latency caching',
    icon: Database,
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Pandas & SciPy'],
  },
  {
    num: '04',
    title: 'Engineering Tooling & Delivery',
    subtitle: 'Version control, API verification, and agile project workflows',
    icon: Wrench,
    skills: ['Git & GitHub', 'IntelliJ IDEA', 'VS Code', 'Postman', 'Jira', 'Linux CLI'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section section-divider relative">
      <div className="container-width">
        <SectionHeading
          index="05"
          eyebrow="Technical Capabilities"
          title={
            <>
              Core <span className="serif-italic font-normal text-[1.08em]">engineering stack.</span>
            </>
          }
          description="Languages, frameworks, and infrastructure tools relied upon to take systems from design to production."
        />

        {/* Structured Horizontal Specification Matrix */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {SKILL_CATEGORIES.map(({ num, title, subtitle, icon: Icon, skills }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-center md:gap-8"
            >
              <div className="flex items-start gap-4 md:col-span-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.02] text-accent">
                  <Icon size={18} />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-zinc-500">{num}</span>
                    <h3 className="text-base font-semibold text-zinc-100">{title}</h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500">{subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 md:col-span-7">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-accent/45 hover:text-accent-light"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
