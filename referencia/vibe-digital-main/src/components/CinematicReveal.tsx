import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface CinematicRevealProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  speed?: number;
  objectFit?: "cover" | "contain";
}

export default function CinematicReveal({
  src,
  alt,
  className,
  containerClassName,
  speed = 0.5,
  objectFit = "cover",
}: CinematicRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", `${15 * speed}%`]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden group", containerClassName)}>
      <motion.div
        style={{ scale, y }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="h-full w-full will-change-transform flex items-center justify-center"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn(
            "w-full h-full transition-all duration-700 brightness-[0.8] contrast-[1.1] group-hover:scale-105 group-hover:brightness-100",
            objectFit === "cover" ? "object-cover" : "object-contain",
            className,
          )}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.6)] group-hover:shadow-[inset_0_0_20px_rgba(0,0,0,0.4)] transition-all duration-700 pointer-events-none" />
      </motion.div>
    </div>
  );
}
