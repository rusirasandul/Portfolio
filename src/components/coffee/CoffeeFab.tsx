import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, X, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import CoffeeBooking from './CoffeeBooking';

/** Floating "Meet for Coffee" button sitting beside the AI concierge. */
const CoffeeFab = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', bounce: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
        aria-label="Schedule a coffee meeting with Rusira"
        className="group fixed bottom-5 right-[5.5rem] z-50 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-accent-light to-accent text-ink-950 shadow-glow sm:bottom-6 sm:right-[6rem]"
      >
        <Coffee size={21} />
        <span className="pointer-events-none absolute bottom-full right-0 mb-3 whitespace-nowrap rounded-lg border border-white/10 bg-ink-900/95 px-3 py-1.5 text-xs font-medium text-zinc-200 opacity-0 shadow-lg backdrop-blur transition-opacity group-hover:opacity-100">
          Meet for Coffee
        </span>
      </motion.button>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
              onClick={() => setOpen(false)}
            >
              <motion.div
                initial={{ y: 32, opacity: 0, scale: 0.98 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 32, opacity: 0, scale: 0.98 }}
                transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Schedule a Coffee with Rusira"
                className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-ink-950 shadow-2xl sm:rounded-3xl"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.02] px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent-light">
                      <Coffee size={18} />
                    </span>
                    <div>
                      <div className="text-base font-semibold text-zinc-100">
                        Meet Over Coffee
                      </div>
                      <div className="text-xs text-zinc-400">
                        Select a venue and reserve an available time slot.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to="/coffeewithme"
                      onClick={() => setOpen(false)}
                      className="hidden items-center gap-1 rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-zinc-300 hover:border-accent/50 hover:text-accent-light sm:inline-flex"
                    >
                      Dedicated Page <ExternalLink size={12} />
                    </Link>
                    <button
                      onClick={() => setOpen(false)}
                      className="grid h-9 w-9 place-items-center rounded-full text-zinc-400 hover:bg-white/5 hover:text-white"
                      aria-label="Close"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
                <div className="overflow-y-auto p-4 sm:p-6">
                  <CoffeeBooking compact />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default CoffeeFab;
