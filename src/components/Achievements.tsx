import { motion } from 'framer-motion';
import { Linkedin, ExternalLink, Radio } from 'lucide-react';
import SectionHeading from './SectionHeading';

const POST_IDS = [
  '7418240089471778816',
  '7391081779711033344',
  '7365634360898695169',
  '7328475828961378304',
  '7308171524920745984',
  '7306509454324219905',
  '7299672042600046592',
  '7297098846801641472',
  '7296970439954767872',
];

const LinkedInEmbedCard = ({ id, index }: { id: string; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
    viewport={{ once: true }}
    className="overflow-hidden rounded-2xl border border-cyan-400/30 bg-ink-900 shadow-card transition-all duration-300 hover:border-amber-400/70 hover:shadow-glow-sm"
  >
    <div className="flex items-center justify-between border-b border-cyan-400/20 bg-ink-950/90 px-3.5 py-2 font-mono text-[10px] tracking-widest text-cyan-300">
      <span className="inline-flex items-center gap-1.5">
        <Radio size={12} className="text-red-500 animate-pulse" />
        FEED // LOG-0{index + 1}
      </span>
      <span className="text-amber-400">STARK.NET</span>
    </div>
    <iframe
      src={`https://www.linkedin.com/embed/feed/update/urn:li:activity:${id}`}
      height="550"
      width="100%"
      frameBorder="0"
      allowFullScreen
      title={`LinkedIn post ${id}`}
      className="h-[550px] w-full bg-white"
    />
  </motion.div>
);

const Achievements = () => {
  return (
    <section id="achievements" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-cyan-400/12 blur-[130px]" />

      <div className="container-width">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Satellite Feed // Live Telemetry"
            title={<>Transmissions from <span className="text-gradient">Stark Network</span></>}
            description="Real-time dispatches, milestones, and field broadcasts from my engineering journey."
          />
          <a
            href="https://www.linkedin.com/in/rusira-sandul-b6bb87292"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost mb-12 !py-2.5 !px-4"
          >
            <Linkedin size={16} />
            Sync on LinkedIn
            <ExternalLink size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POST_IDS.map((id, index) => (
            <LinkedInEmbedCard key={id} id={id} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
