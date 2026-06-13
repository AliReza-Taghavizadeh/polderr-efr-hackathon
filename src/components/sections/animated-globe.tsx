"use client";

import { motion } from "framer-motion";

/**
 * Lightweight animated globe — a rotating SVG sphere with orbiting connection
 * nodes, evoking a connected network of organizations. Pure SVG/Framer Motion,
 * no external map tiles, so it stays fast and dependency-free on the hero.
 */
export function AnimatedGlobe() {
  const nodes = [
    { cx: 70, cy: 60, delay: 0 },
    { cx: 150, cy: 40, delay: 0.4 },
    { cx: 200, cy: 110, delay: 0.8 },
    { cx: 120, cy: 150, delay: 1.2 },
    { cx: 50, cy: 130, delay: 1.6 },
  ];

  return (
    <div className="relative aspect-square">
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-full bg-sunrise opacity-30 blur-3xl"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg
        viewBox="0 0 250 250"
        className="relative size-full drop-shadow-xl"
        role="img"
        aria-label="A connected network of organizations across the globe"
      >
        <defs>
          <radialGradient id="sphere" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="hsl(38 95% 68%)" />
            <stop offset="50%" stopColor="hsl(24 94% 53%)" />
            <stop offset="100%" stopColor="hsl(152 55% 34%)" />
          </radialGradient>
        </defs>

        <circle cx="125" cy="125" r="100" fill="url(#sphere)" />

        {/* Rotating latitude/longitude lines */}
        <motion.g
          style={{ originX: "125px", originY: "125px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          stroke="white"
          strokeOpacity="0.4"
          fill="none"
        >
          <ellipse cx="125" cy="125" rx="100" ry="40" />
          <ellipse cx="125" cy="125" rx="100" ry="70" />
          <ellipse cx="125" cy="125" rx="40" ry="100" />
          <ellipse cx="125" cy="125" rx="70" ry="100" />
          <line x1="25" y1="125" x2="225" y2="125" />
        </motion.g>

        {/* Orbiting connection nodes */}
        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r="6"
            fill="white"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 1, 0.3], r: [4, 7, 4] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: n.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
}
