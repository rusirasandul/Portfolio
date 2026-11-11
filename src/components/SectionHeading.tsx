import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.6 }}
    className={`mb-12 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
  >
    <span className="eyebrow">
      <span className="h-2 w-2 rotate-45 bg-red-500 shadow-[0_0_8px_#e11d2f]" />
      <span className="h-px w-6 bg-gradient-to-r from-amber-400 to-cyan-400" />
      // {eyebrow}
    </span>
    <h2 className="mt-4 text-balance font-display text-2xl font-extrabold uppercase tracking-wider leading-tight sm:text-4xl md:text-5xl">
      {title}
    </h2>
    {description && (
      <p className="mt-3 text-base leading-relaxed text-zinc-300 sm:mt-4 sm:text-lg">
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
