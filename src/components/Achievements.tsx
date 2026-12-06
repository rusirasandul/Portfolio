import { motion } from 'framer-motion';
import { Linkedin, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

const POST_IDS = [
  '7418240089471778816',
  '7391081779711033344',
  '7365634360898695169',
  '7328475828961378304',
  '7308171524920745984',
  '7306509454324219905',
];

const LinkedInEmbedCard = ({ id, index }: { id: string; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    viewport={{ once: true }}
    className="glass overflow-hidden rounded-2xl p-2 transition-all duration-300 hover:border-accent/40"
  >
    <div className="overflow-hidden rounded-xl bg-white">
      <iframe
        src={`https://www.linkedin.com/embed/feed/update/urn:li:activity:${id}`}
        height="520"
        width="100%"
        frameBorder="0"
        allowFullScreen
        loading="lazy"
        title={`LinkedIn post ${id}`}
        className="h-[520px] w-full"
      />
    </div>
  </motion.div>
);

const Achievements = () => {
  return (
    <section id="achievements" className="section section-divider relative overflow-hidden">
      <div className="container-width">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="06"
            eyebrow="Insights & Milestones"
            title={
              <>
                Recent <span className="serif-italic font-normal text-[1.08em]">highlights.</span>
              </>
            }
            description="Selected publications, conference leadership, and milestones shared on LinkedIn."
          />
          <a
            href="https://www.linkedin.com/in/rusira-sandul-b6bb87292"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost mb-14 !py-2.5 !px-5 !text-xs"
          >
            <Linkedin size={15} className="text-accent" />
            Connect on LinkedIn
            <ArrowUpRight size={14} />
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
