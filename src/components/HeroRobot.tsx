import { useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

/**
 * Interactive Iron Man Mark LXXXV Armor Bust tucked into the bottom-left corner:
 * - Crimson & Gold faceplate that tracks the user's cursor
 * - Glowing Arc-Cyan eyes with parallax movement
 * - Chest plate with pulsing triangular Arc Reactor core
 */
const HeroRobot = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      mouseX.set(event.clientX - centerX);
      mouseY.set(event.clientY - centerY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const halfW = typeof window !== 'undefined' ? window.innerWidth / 2 : 720;
  const halfH = typeof window !== 'undefined' ? window.innerHeight / 2 : 450;

  const headX = useSpring(useTransform(mouseX, [-halfW, halfW], [-14, 14]), { stiffness: 120, damping: 18 });
  const headY = useSpring(useTransform(mouseY, [-halfH, halfH], [-10, 10]), { stiffness: 120, damping: 18 });
  const eyesX = useSpring(useTransform(mouseX, [-halfW, halfW], [-20, 20]), { stiffness: 150, damping: 16 });
  const eyesY = useSpring(useTransform(mouseY, [-halfH, halfH], [-12, 12]), { stiffness: 150, damping: 16 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
      className="pointer-events-none absolute bottom-0 left-2 z-[2] hidden select-none lg:block"
    >
      {/* Ambient Crimson + Arc Cyan Glow behind Iron Man */}
      <div className="absolute bottom-8 left-8 h-48 w-48 rounded-full bg-red-600/30 blur-[85px]" />
      <div className="absolute bottom-14 left-16 h-32 w-32 rounded-full bg-cyan-400/25 blur-[65px]" />

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <svg
          width="280"
          height="280"
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[220px] w-[220px] lg:h-[260px] lg:w-[260px]"
        >
          <defs>
            <linearGradient id="imCrimson" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="50%" stopColor="#b91c1c" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>
            <linearGradient id="imGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <radialGradient id="imArc" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#00f0ff" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* --- CHEST ARMOR & SHOULDERS (static) --- */}
          <g>
            {/* Pauldrons / Shoulders */}
            <path
              d="M95 315 L155 280 L175 460 L85 460 Z"
              fill="url(#imCrimson)"
              stroke="#fbbf24"
              strokeWidth="3"
            />
            <path
              d="M405 315 L345 280 L325 460 L415 460 Z"
              fill="url(#imCrimson)"
              stroke="#fbbf24"
              strokeWidth="3"
            />
            {/* Main Sternum / Chest Plate */}
            <path
              d="M150 280 L250 262 L350 280 L330 465 L170 465 Z"
              fill="url(#imCrimson)"
              stroke="#fbbf24"
              strokeWidth="4"
            />
            {/* Gold collarbone trim */}
            <path d="M168 294 L250 278 L332 294 L320 314 L250 300 L180 314 Z" fill="url(#imGold)" />
            {/* Armored Neck Column */}
            <rect x="218" y="242" width="64" height="38" rx="8" fill="#7f1d1d" stroke="#fbbf24" strokeWidth="2.5" />

            {/* Chest Arc Reactor Housing */}
            <circle cx="250" cy="368" r="44" fill="#090c15" stroke="#fbbf24" strokeWidth="3.5" />
            <circle
              cx="250"
              cy="368"
              r="35"
              fill="url(#imArc)"
              stroke="#00f0ff"
              strokeWidth="2.5"
              className="animate-pulse"
            />
            {/* Triangular Mark LXXXV Core */}
            <polygon
              points="250,342 276,385 224,385"
              fill="#e0f2fe"
              stroke="#00f0ff"
              strokeWidth="2"
              className="robo-glow"
            />
            <circle cx="250" cy="368" r="9" fill="#ffffff" />
          </g>

          {/* --- IRON MAN HELMET (tracks cursor) --- */}
          <motion.g style={{ x: headX, y: headY }}>
            {/* Outer Crimson Helmet Shell */}
            <path
              d="M250 48 L155 78 L132 155 L148 232 L202 262 L298 262 L352 232 L368 155 L345 78 Z"
              fill="url(#imCrimson)"
              stroke="#fbbf24"
              strokeWidth="4"
            />
            {/* Gold Titanium Faceplate */}
            <path
              d="M182 82 L214 134 L286 134 L318 82 L344 146 L332 222 L292 250 L208 250 L168 222 L156 146 Z"
              fill="url(#imGold)"
              stroke="#78350f"
              strokeWidth="3"
            />
            {/* Crimson Center Forehead Crest */}
            <path d="M214 56 L286 56 L274 132 L226 132 Z" fill="url(#imCrimson)" stroke="#fbbf24" strokeWidth="2" />
            {/* Cheek Armor Lines */}
            <path d="M168 190 L206 212 L202 238" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
            <path d="M332 190 L294 212 L298 238" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />

            {/* --- GLOWING ARC-REACTOR EYES (parallax) --- */}
            <motion.g style={{ x: eyesX, y: eyesY }}>
              {/* Left Eye Slit */}
              <polygon
                points="170,152 230,162 224,176 166,166"
                fill="#00f0ff"
                stroke="#ffffff"
                strokeWidth="2"
                className="robo-glow"
              />
              {/* Right Eye Slit */}
              <polygon
                points="330,152 270,162 276,176 334,166"
                fill="#00f0ff"
                stroke="#ffffff"
                strokeWidth="2"
                className="robo-glow"
              />
            </motion.g>

            {/* Iconic Frown / Jaw Slit */}
            <path
              d="M204 222 L222 212 L278 212 L296 222 L284 232 L216 232 Z"
              fill="#090c15"
              stroke="#7f1d1d"
              strokeWidth="2.5"
            />
          </motion.g>
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default HeroRobot;
