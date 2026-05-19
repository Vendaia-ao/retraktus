import { motion } from "motion/react";
import { useMemo } from "react";

/**
 * Pequenas partículas flutuantes que evocam instrumentos cinematográficos:
 * - rolos de filme (círculos com perfurações)
 * - claquetes (retângulos com listra)
 * - frames (quadros vazios)
 * - apertures (íris)
 */

type Shape = "reel" | "clapper" | "frame" | "aperture";

function ShapeSVG({ type }: { type: Shape }) {
  switch (type) {
    case "reel":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" fill="none">
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1" />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const r = (a * Math.PI) / 180;
            return (
              <circle
                key={a}
                cx={20 + Math.cos(r) * 11}
                cy={20 + Math.sin(r) * 11}
                r="2"
                stroke="currentColor"
                strokeWidth="0.8"
              />
            );
          })}
        </svg>
      );
    case "clapper":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" fill="none">
          <rect x="4" y="14" width="32" height="22" stroke="currentColor" strokeWidth="1" />
          <path d="M4 14 L10 6 L14 14 M14 14 L20 6 L24 14 M24 14 L30 6 L34 14" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case "frame":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" fill="none">
          <rect x="3" y="8" width="34" height="24" stroke="currentColor" strokeWidth="1" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={`l-${i}`} x="5" y={9 + i * 5} width="2" height="3" fill="currentColor" />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={`r-${i}`} x="33" y={9 + i * 5} width="2" height="3" fill="currentColor" />
          ))}
        </svg>
      );
    case "aperture":
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full" fill="none">
          <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const r = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1="20"
                y1="20"
                x2={20 + Math.cos(r) * 14}
                y2={20 + Math.sin(r) * 14}
                stroke="currentColor"
                strokeWidth="0.6"
              />
            );
          })}
        </svg>
      );
  }
}

export default function FloatingCinemaParticles() {
  const particles = useMemo(() => {
    const shapes: Shape[] = ["reel", "clapper", "frame", "aperture"];
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      type: shapes[i % shapes.length],
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 16 + Math.random() * 28,
      duration: 18 + Math.random() * 22,
      delay: Math.random() * 10,
      opacity: 0.05 + Math.random() * 0.1,
      drift: (Math.random() - 0.5) * 60,
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute text-white"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -40, 0, 40, 0],
            x: [0, p.drift, 0, -p.drift, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <ShapeSVG type={p.type} />
        </motion.div>
      ))}
    </div>
  );
}
