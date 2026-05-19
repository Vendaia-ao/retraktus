import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface TripleImageSectionProps {
  images: string[];
}

export default function TripleImageSection({ images }: TripleImageSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.5], ["0%", "-40%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.5], ["0%", "40%"]);
  const scaleCenter = useTransform(scrollYProgress, [0, 0.5], [0.98, 1.02]);

  return (
    <div ref={containerRef} className="relative py-10 px-6 overflow-hidden max-w-5xl mx-auto">
      <div className="relative h-[35vh] md:h-[60vh] flex items-center justify-center">
        {/* Left Image (Behind) */}
        <motion.div
          style={{ x: leftX }}
          className="absolute w-1/2 md:w-1/2 aspect-[3/4] z-10"
        >
          <img
            src={images[0]}
            alt="Lateral 1"
            className="w-full h-full object-cover brightness-50 opacity-40 md:opacity-80 rounded-sm"
          />
        </motion.div>

        {/* Right Image (Behind) */}
        <motion.div
          style={{ x: rightX }}
          className="absolute w-1/2 md:w-1/2 aspect-[3/4] z-10"
        >
          <img
            src={images[1]}
            alt="Lateral 2"
            className="w-full h-full object-cover brightness-50 opacity-40 md:opacity-80 rounded-sm"
          />
        </motion.div>

        {/* Center Image (Top) */}
        <motion.div
          style={{ scale: scaleCenter }}
          className="relative w-[65%] md:w-[60%] aspect-[3/4] z-20 shadow-2xl"
        >
          <img
            src={images[2]}
            alt="Central"
            className="w-full h-full object-cover rounded-md"
          />
          <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.4)]" />
        </motion.div>
      </div>
    </div>
  );
}
