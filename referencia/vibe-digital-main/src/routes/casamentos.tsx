import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import TextAnimate from "@/components/TextAnimate";
import CinematicReveal from "@/components/CinematicReveal";

export const Route = createFileRoute("/casamentos")({
  component: Weddings,
  head: () => ({
    meta: [
      { title: "Casamentos em Angola — Vibe Digital Entertainment" },
      {
        name: "description",
        content:
          "Cinematografia de casamentos em Angola. Histórias reais, sentimentos eternos capturados com alma e propósito em Luanda, Zango 1.",
      },
      { property: "og:title", content: "Casamentos — Vibe Digital Angola" },
    ],
  }),
});

const weddingScenes = [
  {
    title: "A Espera",
    description:
      "Cada detalhe, cada batida de coração acelerada antes do grande momento.",
    image:
      "/imgs/img14.jpg",
  },
  {
    title: "O Encontro",
    description: "O olhar que diz tudo, o silêncio que ensurdece a alma.",
    image:
      "/imgs/img15.jpg",
  },
  {
    title: "A Celebração",
    description:
      "A explosão de alegria onde duas vidas se tornam uma única jornada.",
    image:
      "/imgs/img16.jpg",
  },
];

function Weddings() {
  return (
    <div className="relative pt-40 px-8 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <header className="mb-40">
          <TextAnimate
            text="Histórias Reais,"
            className="text-5xl md:text-9xl opacity-20"
          />
          <TextAnimate
            text="Sentimentos Eternos"
            className="text-5xl md:text-9xl -mt-4 md:-mt-8"
          />
        </header>

        <section className="space-y-[30vh]">
          {weddingScenes.map((scene, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-20 items-center`}
            >
              <div className="w-full md:w-3/5">
                <CinematicReveal
                  src={scene.image}
                  alt={scene.title}
                  containerClassName="aspect-video"
                />
              </div>
              <div className="w-full md:w-2/5 space-y-6">
                <span className="font-display text-xs tracking-[0.5em] text-white/40 uppercase">
                  Cena 0{index + 1}
                </span>
                <TextAnimate
                  text={scene.title}
                  as="h3"
                  className="text-4xl md:text-6xl"
                />
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.6 }}
                  viewport={{ once: true }}
                  className="text-lg font-sans font-light leading-relaxed max-w-sm"
                >
                  {scene.description}
                </motion.p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
