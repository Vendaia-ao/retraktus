import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import TextAnimate from "@/components/TextAnimate";
import CinematicReveal from "@/components/CinematicReveal";

export const Route = createFileRoute("/sobre")({
  component: About,
  head: () => ({
    meta: [
      { title: "História — Vibe Digital Entertainment Angola" },
      {
        name: "description",
        content:
          "Conheça a essência da Vibe Digital. Localizados no Zango 1, Luanda, somos contadores de histórias que acreditam na eternidade de cada momento em Angola.",
      },
      { property: "og:title", content: "História — Vibe Digital Angola" },
    ],
  }),
});

function About() {
  return (
    <div className="relative pt-40 px-8 md:px-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
        <div className="md:col-span-5 md:sticky md:top-40">
          <TextAnimate text="Nossa Essência" className="text-6xl md:text-8xl mb-8" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1.2 }}
            className="text-lg leading-relaxed font-sans font-light"
          >
            A Vibe Digital nasceu da vontade de parar o tempo. Não apenas como um
            registro, mas como uma experiência imersiva. Somos contadores de histórias
            que acreditam na eternidade de um segundo bem capturado.
          </motion.p>
        </div>

        <div className="md:col-span-7 space-y-40 pb-40">
          <CinematicReveal
            src="/imgs/img12.jpg"
            alt="Behind the scenes"
            containerClassName="aspect-[4/5]"
          />
          <div className="font-serif text-2xl md:text-3xl italic opacity-80 leading-relaxed">
            <p>
              "A fotografia é a única linguagem que pode ser entendida em qualquer lugar
              do mundo."
            </p>
          </div>
          <CinematicReveal
            src="/imgs/img13.jpg"
            alt="Vision"
            containerClassName="aspect-video"
          />
        </div>
      </div>
    </div>
  );
}
