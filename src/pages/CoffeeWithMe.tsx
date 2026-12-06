import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Coffee, MapPin } from 'lucide-react';
import CoffeeBooking from '../components/coffee/CoffeeBooking';
import { COFFEE_AREAS } from '../data/coffeeSpots';

const CoffeeWithMe = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = 'Meet Over Coffee — Rusira Sandul';
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, []);

  const spotCount = COFFEE_AREAS.reduce((n, a) => n + a.spots.length, 0);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/3 h-[38rem] w-[38rem] rounded-full bg-accent/[0.06] blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-[30rem] w-[30rem] rounded-full bg-white/[0.02] blur-[150px]" />
      </div>

      <header className="container-width flex items-center justify-between px-6 py-6 sm:px-10 lg:px-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-accent/50 hover:text-accent-light"
        >
          <ArrowLeft size={14} /> Return to Portfolio
        </Link>
        <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
          rusirasandul.online/coffeewithme
        </span>
      </header>

      <main className="container-width px-6 pb-24 sm:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent-light">
            <Coffee size={24} />
          </span>
          <div className="eyebrow justify-center">
            <span className="h-px w-6 bg-accent/60" />
            <span>In-Person Conversation</span>
            <span className="h-px w-6 bg-accent/60" />
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
            Let&apos;s meet over{' '}
            <span className="serif-italic font-normal text-[1.08em]">coffee.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Interested in discussing engineering roles, collaborations, or architecture over a
            cup of coffee? Choose from {spotCount} curated venues across Colombo and the South
            Coast, and reserve a time slot that suits your schedule.
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            <MapPin size={12} className="text-accent" /> Colombo · Dehiwala · Matara · Mirissa · Weligama
          </p>
        </motion.div>

        <div className="mx-auto max-w-5xl">
          <CoffeeBooking />
        </div>
      </main>
    </div>
  );
};

export default CoffeeWithMe;
