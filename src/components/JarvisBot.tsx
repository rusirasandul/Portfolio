import { useState, useEffect, useRef } from 'react';
import { X, Send, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  text: string;
  sender: 'user' | 'bot';
  isLoading?: boolean;
}

const GREETING =
  "Good evening. I am J.A.R.V.I.S. — Rusira's Stark-grade AI interface. All suit telemetry, project blueprints, and operational records are online. How may I assist you?";

const JarvisBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: GREETING, sender: 'bot' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Proactively pop a greeting bubble to grab attention
  useEffect(() => {
    if (isOpen || bubbleDismissed) return;
    const show = setTimeout(() => setShowBubble(true), 2500);
    const hide = setTimeout(() => setShowBubble(false), 11000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [isOpen, bubbleDismissed]);

  const openChat = () => {
    setIsOpen(true);
    setShowBubble(false);
    setBubbleDismissed(true);
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    const userMessage = inputValue;

    setMessages((prev) => [...prev, { text: userMessage, sender: 'user' }]);
    setInputValue('');
    setMessages((prev) => [
      ...prev,
      { text: 'Scanning Stark mainframes\u2026', sender: 'bot', isLoading: true },
    ]);

    try {
      const response = await fetch('https://portfolio-ffqi.vercel.app/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      });
      const data = await response.json();
      setMessages((prev) => [
        ...prev.filter((m) => !m.isLoading),
        { text: data.reply, sender: 'bot' },
      ]);
    } catch (error) {
      console.error('JARVIS connection error:', error);
      setMessages((prev) => [
        ...prev.filter((m) => !m.isLoading),
        {
          text: 'Apologies, sir \u2014 Stark satellite uplink is momentarily offline. Please try again shortly.',
          sender: 'bot',
        },
      ]);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', bounce: 0.25, duration: 0.4 }}
            className="glass mb-4 w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-3xl border border-cyan-400/40 bg-ink-950/90"
          >
            <div className="flex items-center justify-between border-b border-cyan-400/25 bg-gradient-to-r from-red-600/25 via-amber-500/15 to-cyan-400/20 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-cyan-300/60 bg-cyan-400/20 text-cyan-300 shadow-glow-sm">
                  <Cpu size={18} />
                </span>
                <div>
                  <div className="font-display text-xs font-bold uppercase tracking-widest text-cyan-300">
                    J.A.R.V.I.S. // AI CORE
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-amber-300">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    </span>
                    STARK HUD ASSISTANT
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-white/5 hover:text-cyan-300"
                aria-label="Close assistant chat"
              >
                <X size={18} />
              </button>
            </div>

            <div className="h-80 space-y-3 overflow-y-auto p-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'rounded-br-md border border-amber-400/50 bg-gradient-to-r from-red-600 to-amber-600 text-white'
                        : 'rounded-bl-md border border-cyan-400/25 bg-cyan-400/[0.06] text-cyan-100'
                    }`}
                  >
                    <span
                      className={`whitespace-pre-line ${
                        msg.isLoading ? 'font-mono text-xs italic text-cyan-300' : ''
                      }`}
                    >
                      {msg.text}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex gap-2 border-t border-cyan-400/20 p-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Query J.A.R.V.I.S. mainframe..."
                className="glass-input flex-1 !py-2.5 text-sm"
              />
              <button
                onClick={handleSend}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-300/60 bg-cyan-400/20 text-cyan-200 transition-all hover:bg-cyan-400/35 hover:shadow-glow-sm"
                aria-label="Send message"
              >
                <Send size={17} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Proactive HUD greeting bubble */}
      <AnimatePresence>
        {showBubble && !isOpen && (
          <motion.button
            onClick={openChat}
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            transition={{ type: 'spring', bounce: 0.4, duration: 0.5 }}
            className="glass absolute bottom-[4.25rem] right-0 w-[min(16rem,calc(100vw-2.5rem))] rounded-2xl rounded-br-md border border-cyan-400/40 bg-ink-950/90 p-3.5 text-left"
          >
            <div className="flex items-start gap-2.5">
              <Cpu size={18} className="mt-0.5 shrink-0 text-cyan-400 animate-pulse" />
              <p className="text-xs leading-relaxed text-zinc-200">
                <span className="font-display font-bold text-cyan-300">J.A.R.V.I.S. ONLINE</span> — Tap the Arc Reactor to query Rusira&apos;s Stark files.
              </p>
            </div>
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                setShowBubble(false);
                setBubbleDismissed(true);
              }}
              className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full border border-cyan-400/40 bg-ink-900 text-zinc-400 transition-colors hover:text-white"
              aria-label="Dismiss greeting"
            >
              <X size={11} />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Arc Reactor Trigger */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => (isOpen ? setIsOpen(false) : openChat())}
        aria-label="Toggle Jarvis"
        className="jarvis-fab relative grid h-14 w-14 place-items-center overflow-visible rounded-full text-ink-950"
      >
        {!isOpen && (
          <>
            <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-cyan-400/55" />
            <span className="anim-delay-600 absolute inset-0 -z-10 animate-ping rounded-full bg-cyan-400/35" />
          </>
        )}
        <AnimatePresence mode="wait">
          <motion.span
            key={isOpen ? 'close' : 'open'}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative grid place-items-center"
          >
            {isOpen ? (
              <X size={24} className="text-ink-950" />
            ) : (
              /* Mini Arc Reactor Triangle Emblem */
              <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="17" stroke="#05070d" strokeWidth="2" strokeDasharray="4 3" />
                <polygon points="20,9 31,28 9,28" fill="#ffffff" stroke="#05070d" strokeWidth="2" />
              </svg>
            )}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default JarvisBot;
