import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MapPin, ArrowUpRight, Radio } from 'lucide-react';
import SectionHeading from './SectionHeading';

const CONTACTS = [
  {
    icon: Mail,
    code: 'CH-01',
    label: 'Encrypted Mail',
    value: 'rusirasandulhw@gmail.com',
    href: 'mailto:rusirasandulhw@gmail.com',
  },
  {
    icon: Github,
    code: 'CH-02',
    label: 'Blueprint Vault (GitHub)',
    value: 'github.com/rusirasandul',
    href: 'https://github.com/rusirasandul',
  },
  {
    icon: Linkedin,
    code: 'CH-03',
    label: 'Stark Network (LinkedIn)',
    value: 'in/rusira-sandul',
    href: 'https://www.linkedin.com/in/rusira-sandul-b6bb87292',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Transmission received by J.A.R.V.I.S.! Rusira will respond shortly.");
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <section id="contact" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 right-1/4 -z-10 h-96 w-96 rounded-full bg-red-600/15 blur-[140px]" />

      <div className="container-width">
        <SectionHeading
          eyebrow="Direct Comm Link // Stark Tower"
          title={<>Initiate a <span className="text-gradient">Joint Protocol</span></>}
          description="Have a high-impact mission, project, or collaboration in mind? Open a direct frequency."
          align="center"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="glass flex flex-col justify-between gap-8 rounded-3xl p-8"
          >
            <div>
              <div className="mb-3 flex items-center justify-between font-mono text-xs text-cyan-400">
                <span className="inline-flex items-center gap-1.5">
                  <Radio size={13} className="text-red-500 animate-pulse" />
                  COMM-LINK // OPEN
                </span>
                <span className="text-amber-400">FREQ: 104.8 GHZ</span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                Establish Connection
              </h3>
              <p className="mt-3 text-zinc-300">
                Always ready for ambitious engineering challenges, R&amp;D collaborations, and new opportunities.
                Drop a transmission and J.A.R.V.I.S. will route it straight to my HUD.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-red-600/15 px-4 py-2 font-mono text-xs text-amber-200">
                <MapPin size={14} className="text-cyan-400" />
                SECTOR: COLOMBO, SRI LANKA
              </div>
            </div>

            <div className="space-y-3">
              {CONTACTS.map(({ icon: Icon, code, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-4 transition-all hover:border-amber-400/60 hover:bg-red-600/15"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-400/30 bg-ink-900 text-amber-400">
                    <Icon size={19} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400/80">
                      // {code} · {label}
                    </div>
                    <div className="truncate font-semibold text-zinc-100">{value}</div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-cyan-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-300"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-8"
          >
            <div className="mb-5 flex items-center justify-between border-b border-cyan-400/20 pb-3 font-mono text-xs text-cyan-400">
              <span>// TRANSMISSION CONSOLE</span>
              <span className="text-amber-400">ENCRYPTED</span>
            </div>
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Operative Name" name="name" value={formData.name} onChange={handleChange} />
                <Field
                  label="Return Frequency (Email)"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Mission Briefing / Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Transmit your project parameters or message..."
                  className="glass-input resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                className="btn-primary w-full !py-3.5"
              >
                Transmit Message
                <Send size={16} />
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Field: React.FC<FieldProps> = ({ label, name, type = 'text', value, onChange }) => (
  <div>
    <label htmlFor={name} className="mb-2 block font-mono text-xs uppercase tracking-wider text-cyan-300">
      {label}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      required
      placeholder={label}
      className="glass-input"
    />
  </div>
);

export default Contact;
