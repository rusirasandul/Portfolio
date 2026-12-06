import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  text: string;
  sender: 'user' | 'bot';
  isLoading?: boolean;
}

const GREETING =
  "Hello — I'm Rusira's AI portfolio concierge. Ask me anything about his engineering experience, projects, academic background, or technical stack.";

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

  useEffect(() => {
    if (isOpen || bubbleDismissed) return;
    const show = setTimeout(() => setShowBubble(true), 2800);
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
      { text: 'Reviewing portfolio records\u2026', sender: 'bot', isLoading: true },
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
      console.error('Assistant connection error:', error);
      setMessages((prev) => [
        ...prev.filter((m) => !m.isLoading),
        {
          text: 'I could not reach the assistant service right now. Please try again shortly or reach out via the contact section.',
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
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', bounce: 0.2, duration: 0.38 }}
            className="glass mb-4 w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-ink-950/95"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent-light">
                  <Sparkles size={16} />
                </span>
                <div>
                  <div className="text-sm font-semibold text-zinc-100">
                    Portfolio Concierge
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    AI Assistant · Online
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-100"
                aria-label="Close assistant chat"
              >
                <X size={17} />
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
                        ? 'rounded-br-sm bg-accent text-ink-950 font-medium'
                        : 'rounded-bl-sm border border-white/[0.08] bg-white/[0.03] text-zinc-200'
                    }`}
                  >
                    <span
                      className={`whitespace-pre-line ${
                        msg.isLoading ? 'italic text-zinc-400' : ''
                      }`}
                    >
                      {msg.text}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex gap-2 border-t border-white/[0.08] p-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about experience, projects..."
                className="glass-input flex-1 !py-2.5 text-sm"
              />
              <button
                onClick={handleSend}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-ink-950 transition-all hover:bg-accent-light"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle greeting bubble */}
      <AnimatePresence>
        {showBubble && !isOpen && (
          <motion.button
            onClick={openChat}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="glass absolute bottom-[4.25rem] right-0 w-[min(15.5rem,calc(100vw-2.5rem))] rounded-2xl rounded-br-sm p-3.5 text-left"
          >
            <div className="flex items-start gap-2.5">
              <Sparkles size={15} className="mt-0.5 shrink-0 text-accent" />
              <p className="text-xs leading-relaxed text-zinc-300">
                Have a question about Rusira&apos;s work? <span className="font-medium text-accent-light">Ask the AI concierge.</span>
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
              className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full border border-white/15 bg-ink-900 text-zinc-400 transition-colors hover:text-white"
              aria-label="Dismiss greeting"
            >
              <X size={11} />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Concierge Trigger */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => (isOpen ? setIsOpen(false) : openChat())}
        aria-label="Toggle Jarvis"
        className="jarvis-fab relative grid h-13 w-13 sm:h-14 sm:w-14 place-items-center rounded-full text-accent-light transition-colors hover:border-accent"
        style={{ width: '3.5rem', height: '3.5rem' }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={isOpen ? 'close' : 'open'}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {isOpen ? <X size={21} /> : <MessageSquare size={21} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default JarvisBot;
