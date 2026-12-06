import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.55 }}
    className={`mb-14 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
  >
    <div className={`eyebrow ${align === 'center' ? 'justify-center' : ''}`}>
      {index && <span className="text-zinc-500">{index}</span>}
      <span className="h-px w-8 bg-accent/60" />
      <span>{eyebrow}</span>
    </div>
    <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
