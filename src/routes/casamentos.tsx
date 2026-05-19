import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import TextAnimate from "@/components/TextAnimate";
import CinematicReveal from "@/components/CinematicReveal";

export const Route = createFileRoute("/casamentos")({
  component: Weddings,
  head: () => ({
    meta: [
      { title: "Casamentos e Eventos Sociais — RETRAKTUS Angola" },
      {
        name: "description",
        content:
          "Fotografia e live streaming de casamentos e noivados em Angola. Registamos histórias reais e sentimentos eternos em Luanda e no Huambo.",
      },
      { property: "og:title", content: "Casamentos e Eventos — RETRAKTUS" },
    ],
  }),
});

const weddingScenes = [
  {
    title: "A Espera",
    description:
      "Cada detalhe, os preparativos e a batida acelerada do coração antes de caminhar em direção ao altar.",
    image: "/img14.jpeg",
  },
  {
    title: "O Encontro",
    description: "O primeiro olhar, a emoção contida e o sim que une duas histórias para sempre.",
    image: "/img15.jpeg",
  },
  {
    title: "A Celebração",
    description:
      "A partilha da alegria com a família e amigos, registada de forma espontânea, vibrante e intemporal.",
    image: "/img16.jpeg",
  },
];

const steps = [
  {
    num: "01",
    title: "Planeamento Estruturado",
    desc: "Reunião de alinhamento em Luanda ou Huambo para compreender o cronograma do evento, os momentos fundamentais e a dinâmica do local.",
  },
  {
    num: "02",
    title: "Sessão Pré-Wedding (Opcional)",
    desc: "Um ensaio fotográfico descontraído e intimista antes do casamento, perfeito para que o casal se sinta à vontade em frente às lentes.",
  },
  {
    num: "03",
    title: "O Grande Dia",
    desc: "Cobertura completa com múltiplos ângulos e equipamento de topo. Em caso de live streaming, operamos com redundância de sinal móvel.",
  },
  {
    num: "04",
    title: "Pós-Produção e Entrega",
    desc: "Curadoria rigorosa e edição de cor profissional. Entrega em formato digital de alta resolução com galeria online privada.",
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

        {/* Stories Section */}
        <section className="space-y-[20vh] mb-40">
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

        {/* Step-by-Step Guide for GEO & User Experience */}
        <section className="py-20 border-t border-white/10">
          <div className="text-center mb-24">
            <span className="meta-tag">Metodologia</span>
            <h2 className="font-serif italic text-4xl md:text-6xl mt-4">Como Planeamos o Seu Dia</h2>
            <p className="font-sans text-sm opacity-50 mt-4 max-w-lg mx-auto">
              Seguimos um processo rigoroso para garantir que nenhum instante passe despercebido.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="p-8 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors flex flex-col justify-between min-h-[250px]"
              >
                <div className="font-display text-xs tracking-[0.4em] opacity-30">{step.num}</div>
                <div className="space-y-3 mt-8">
                  <h3 className="font-serif text-xl italic">{step.title}</h3>
                  <p className="font-sans text-xs opacity-60 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
