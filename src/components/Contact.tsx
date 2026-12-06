import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MapPin, ArrowUpRight, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';

const CONTACTS = [
  {
    icon: Mail,
    label: 'Direct Email',
    value: 'rusirasandulhw@gmail.com',
    href: 'mailto:rusirasandulhw@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/rusira-sandul',
    href: 'https://www.linkedin.com/in/rusira-sandul-b6bb87292',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/rusirasandul',
    href: 'https://github.com/rusirasandul',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for reaching out. I'll get back to you shortly.");
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <section id="contact" className="section section-divider relative overflow-hidden">
      <div className="container-width">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Channels + Coffee Invitation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <SectionHeading
              index="07"
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s start a{' '}
                  <span className="serif-italic font-normal text-[1.08em]">conversation.</span>
                </>
              }
              description="Whether you are hiring for an engineering role, exploring a collaboration, or simply wish to connect, I would be glad to hear from you."
            />

            <div className="space-y-3">
              {CONTACTS.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-4 transition-all hover:border-accent/40 hover:bg-white/[0.035]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-900 text-accent">
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                        {label}
                      </div>
                      <div className="truncate text-sm font-medium text-zinc-200">{value}</div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-zinc-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-light"
                  />
                </a>
              ))}
            </div>

            {/* Dedicated In-Person Coffee Card */}
            <div className="glass mt-6 rounded-2xl p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                    <Coffee size={12} /> In-Person Meeting
                  </div>
                  <h4 className="mt-1 text-base font-semibold text-zinc-100">
                    Prefer to meet over coffee?
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Select a café across Colombo or the South Coast and reserve a convenient time slot directly.
                  </p>
                </div>
                <Link
                  to="/coffeewithme"
                  className="btn-ghost shrink-0 !px-4 !py-2 !text-xs"
                >
                  Book
                  <ArrowUpRight size={13} />
                </Link>
              </div>
              <div className="mt-3 flex items-center gap-1.5 border-t border-white/[0.06] pt-3 text-[11px] text-zinc-500">
                <MapPin size={12} className="text-accent" />
                Colombo · Dehiwala · Matara · Mirissa · Weligama
              </div>
            </div>
          </motion.div>

          {/* Right Column: Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-7 sm:p-9">
              <div className="mb-6 border-b border-white/[0.07] pb-4">
                <h3 className="text-lg font-semibold text-zinc-100">Send a Direct Message</h3>
                <p className="mt-1 text-xs text-zinc-500">
                  Typical response time is within 24 hours.
                </p>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Full Name" name="name" value={formData.name} onChange={handleChange} />
                  <Field
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Share details about the opportunity, project, or inquiry..."
                    className="glass-input resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.005 }}
                  whileTap={{ scale: 0.995 }}
                  type="submit"
                  className="btn-primary w-full !py-3.5"
                >
                  Send Message
                  <Send size={15} />
                </motion.button>
              </div>
            </form>
          </motion.div>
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
    <label
      htmlFor={name}
      className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
    >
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
