import { createFileRoute } from "@tanstack/react-router";
import CinematicReveal from "@/components/CinematicReveal";
import TextAnimate from "@/components/TextAnimate";

export const Route = createFileRoute("/portfolio")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Portfólio — Vibe Digital Entertainment Angola" },
      {
        name: "description",
        content: "Seleção de obras cinematográficas capturadas em Angola. Casamentos, editorial e momentos eternos no Zango 1, Luanda.",
      },
      { property: "og:title", content: "Portfólio — Vibe Digital Angola" },
    ],
  }),
});

const portfolioItems = [
  {
    src: "/imgs/img6.jpg",
    alt: "Branding",
    span: "row-span-1 col-span-1",
  },
  {
    src: "/imgs/img7.jpg",
    alt: "Detail",
    span: "row-span-2 col-span-1",
  },
  {
    src: "/imgs/img8.jpg",
    alt: "Editorial",
    span: "row-span-1 col-span-2",
  },
  {
    src: "/imgs/img9.jpg",
    alt: "Action",
    span: "row-span-1 col-span-1",
  },
  {
    src: "/imgs/img10.jpg",
    alt: "Love",
    span: "row-span-2 col-span-1",
  },
  {
    src: "/imgs/img11.jpg",
    alt: "Party",
    span: "row-span-1 col-span-1",
  },
];

function Portfolio() {
  return (
    <div className="relative pt-40 px-8 md:px-16">
      <header className="mb-20">
        <TextAnimate text="Portfólio" className="text-6xl md:text-9xl mb-4" />
        <p className="font-display text-[0.6rem] tracking-[0.6em] uppercase opacity-40 ml-2">
          Seleção de obras selecionadas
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
            objectFit="contain"
          />
        ))}
      </div>
    </div>
  );
}
