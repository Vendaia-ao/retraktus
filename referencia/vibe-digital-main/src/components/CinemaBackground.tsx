import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function CinemaBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const fogY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const spaceY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <div
      className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none"
      ref={containerRef}
    >
      <div className="absolute inset-0 bg-brand-cinematic" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#0a1525_0%,transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_85%,#1c1208_0%,transparent_50%)]" />

      <div className="grain-overlay" />

      <motion.div
        style={{ y: spaceY }}
        className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-screen"
      />

      <motion.div style={{ y: fogY }} className="absolute inset-0 opacity-[0.15]">
        <div className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] animate-pulse blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-full h-full bg-[radial-gradient(circle_at_center,rgba(60,80,120,0.05)_0%,transparent_60%)] blur-3xl" />
      </motion.div>

      <div className="absolute inset-0 shadow-[inset_0_0_15vw_rgba(0,0,0,0.8)]" />
    </div>
  );
}
