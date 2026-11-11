import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Coffee, MapPin, Cpu } from 'lucide-react';
import CoffeeBooking from '../components/coffee/CoffeeBooking';
import { COFFEE_AREAS } from '../data/coffeeSpots';
import { StarkHudBackdrop, IronManHelmetIcon } from '../components/StarkHud';

const CoffeeWithMe = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = 'STARK CAFÉ PROTOCOL // Coffee with Rusira ☕';
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, []);

  const spotCount = COFFEE_AREAS.reduce((n, a) => n + a.spots.length, 0);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <StarkHudBackdrop />

      <header className="container-width flex items-center justify-between py-6 px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-ink-900/80 px-4 py-2 font-mono text-xs uppercase tracking-wider text-cyan-300 transition hover:border-amber-400 hover:text-amber-300"
        >
          <ArrowLeft size={15} /> RETURN TO STARK.OS
        </Link>
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-red-600/20 px-3.5 py-1.5 font-mono text-xs text-amber-300">
          <IronManHelmetIcon size={18} /> MK-LXXXV RENDEZVOUS
        </span>
      </header>

      <main className="container-width pb-24 px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl border-2 border-amber-400/80 bg-gradient-to-br from-red-600 via-red-700 to-amber-500 text-white shadow-glow">
            <Coffee size={30} />
          </span>
          <div className="mb-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            <Cpu size={13} className="text-amber-400" />
            // STARK CAFÉ BRIEFING PROTOCOL
          </div>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-wider text-white sm:text-5xl">
            DEPLOY FOR <span className="text-gradient">COFFEE</span>
          </h1>
          <p className="mt-4 text-base text-zinc-300 sm:text-lg">
            Want to talk AI, software architecture, collaborations, or new missions? Lock in one of{' '}
            <span className="font-semibold text-amber-300">{spotCount} verified rendezvous coordinates</span>,
            select an active time window, and J.A.R.V.I.S. will route it straight to my HUD.
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-cyan-300/80">
            <MapPin size={12} className="text-red-500" /> SECTORS: COLOMBO · DEHIWALA · MATARA · MIRISSA · WELIGAMA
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
