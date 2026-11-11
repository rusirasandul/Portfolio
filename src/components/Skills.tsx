import { motion } from 'framer-motion';
import { Layout, Server, Database, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';

const SKILL_CATEGORIES = [
  {
    code: 'SUBSYS-01 // HUD & INTERFACES',
    title: 'Frontend Armory',
    icon: Layout,
    color: 'text-cyan-400',
    skills: ['React', 'Next.js', 'Three.js', 'Framer Motion', 'Tailwind CSS', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    code: 'SUBSYS-02 // CORE REACTOR',
    title: 'Backend Thrusters',
    icon: Server,
    color: 'text-amber-400',
    skills: ['Java', 'Spring Boot', 'Python', 'C#', 'Node.js', 'Nest.js', 'Express', '.NET', 'RESTful APIs'],
  },
  {
    code: 'SUBSYS-03 // MEMORY BANKS',
    title: 'Data Vaults',
    icon: Database,
    color: 'text-red-400',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    code: 'SUBSYS-04 // FLIGHT DIAGNOSTICS',
    title: 'Tools & Deployment',
    icon: Wrench,
    color: 'text-amber-300',
    skills: ['Git', 'GitHub', 'IntelliJ IDEA', 'VS Code', 'Jira', 'Postman', 'Excel'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section relative">
      <div className="container-width">
        <SectionHeading
          eyebrow="Suit Telemetry // Weapons & Subsystems"
          title={<>Technical <span className="text-gradient">Arsenal</span></>}
          description="Core languages, frameworks, and tactical tools powering every Mark-series deployment."
          align="center"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass glass-hover rounded-3xl p-7"
              >
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-widest text-cyan-400/80">
                  <span>// {category.code}</span>
                  <span className="text-amber-400">ONLINE</span>
                </div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-400/30 bg-cyan-400/[0.06]">
                    <Icon size={20} className={category.color} />
                  </span>
                  <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2 }}
                      className="cursor-default rounded-lg border border-cyan-400/25 bg-cyan-400/[0.06] px-3.5 py-2 font-mono text-xs font-semibold text-cyan-100 transition-all hover:border-amber-400 hover:bg-red-600/25 hover:text-amber-300"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
