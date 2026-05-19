import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface FixedCenterSectionProps {
  centerImage: string;
  backgroundImages: string[];
}

export default function FixedCenterSection({ centerImage, backgroundImages }: FixedCenterSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xMove = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);

  return (
    <section ref={containerRef} className="relative py-20 md:py-40 overflow-hidden bg-brand-cinematic">
      {/* Moving Background Layer */}
      <motion.div
        style={{ x: xMove }}
        className="absolute inset-0 flex items-center gap-10 md:gap-20 opacity-20 pointer-events-none"
      >
        {backgroundImages.map((src, i) => (
          <div key={i} className="min-w-[70vw] md:min-w-[30vw] aspect-video">
            <img src={src} alt={`Background ${i}`} className="w-full h-full object-cover grayscale" />
          </div>
        ))}
      </motion.div>

      {/* Fixed Center Image */}
      <div className="relative z-10 flex justify-center px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-[70%] md:max-w-lg w-full h-[40vh] md:h-[65vh] shadow-[0_0_80px_rgba(0,0,0,0.6)] relative rounded-sm overflow-hidden"
        >
          <img src={centerImage} alt="Featured" className="w-full h-full object-cover" />
          <div className="absolute inset-0 border border-white/5" />
          <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.3)]" />
        </motion.div>
      </div>
    </section>
  );
}
