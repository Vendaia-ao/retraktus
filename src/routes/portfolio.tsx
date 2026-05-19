import { createFileRoute } from "@tanstack/react-router";
import CinematicReveal from "@/components/CinematicReveal";
import TextAnimate from "@/components/TextAnimate";

export const Route = createFileRoute("/portfolio")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Portfólio de Eventos — RETRAKTUS Angola" },
      {
        name: "description",
        content: "Explore o portfólio de fotografia, live streaming e videoconferências de eventos corporativos e sociais em Luanda e Huambo, Angola.",
      },
      { property: "og:title", content: "Portfólio de Eventos — RETRAKTUS" },
    ],
  }),
});

const portfolioItems = [
  {
    src: "/img6.jpeg",
    alt: "Fotografia de Evento Corporativo em Luanda",
    span: "row-span-1 col-span-1",
  },
  {
    src: "/img7.jpeg",
    alt: "Cobertura Fotográfica de Casamento Premium",
    span: "row-span-2 col-span-1",
  },
  {
    src: "/img8.jpeg",
    alt: "Transmissão ao Vivo e Live Streaming em Angola",
    span: "row-span-1 col-span-2",
  },
  {
    src: "/img9.jpeg",
    alt: "Sessão Fotográfica Pré-Wedding de Casal",
    span: "row-span-1 col-span-1",
  },
  {
    src: "/img10.jpeg",
    alt: "Videoconferência e Reunião Híbrida Corporativa",
    span: "row-span-2 col-span-1",
  },
  {
    src: "/img11.jpeg",
    alt: "Festa de Casamento e Cobertura Fotográfica",
    span: "row-span-1 col-span-1",
  },
];

function Portfolio() {
  return (
    <div className="relative pt-40 px-8 md:px-16">
      <header className="mb-20">
        <TextAnimate text="Portfólio" className="text-6xl md:text-9xl mb-4" />
        <p className="font-display text-[0.6rem] tracking-[0.6em] uppercase opacity-40 ml-2">
          Nossa galeria de eventos e produções
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-40 auto-rows-[280px]">
        {portfolioItems.map((item, index) => (
          <CinematicReveal
            key={index}
            src={item.src}
            alt={item.alt}
            containerClassName={item.span}
            className="h-full"
            objectFit="cover"
          />
        ))}
      </div>
    </div>
  );
}
