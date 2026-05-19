import { motion } from "motion/react";
import TextAnimate from "./TextAnimate";

const testimonials = [
  {
    quote:
      "O profissionalismo na transmissão em direto do nosso fórum anual foi exemplar. Sem cortes de sinal e com áudio impecável.",
    author: "Direção de Comunicação",
    location: "Evento Corporativo, Talatona (Luanda)",
  },
  {
    quote:
      "Eles capturaram cada detalhe, cada sorriso e cada lágrima do nosso casamento. As fotos transmitem a emoção pura daquele dia.",
    author: "Sandra & Hélder",
    location: "Casamento Social, Huambo",
  },
  {
    quote:
      "Excelente cobertura e suporte de videoconferência. Ligámos as nossas equipas em Luanda e no Huambo com total estabilidade.",
    author: "Eng.º António Barros",
    location: "Conferência Híbrida, Luanda",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-40 px-8 md:px-16">
      <header className="text-center mb-24">
        <span className="meta-tag">O que dizem os nossos clientes</span>
        <TextAnimate
          text="Histórias que ressoam."
          as="h2"
          className="text-5xl md:text-7xl justify-center"
        />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 1,
              delay: i * 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative p-10 border border-white/10 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.04] hover:border-white/20 transition-all duration-700 group"
          >
            <span
              aria-hidden
              className="absolute -top-6 left-8 font-serif text-7xl text-white/20 group-hover:text-white/40 transition-colors duration-700"
            >
              "
            </span>
            <blockquote className="font-serif italic text-xl leading-snug opacity-90">
              {t.quote}
            </blockquote>
            <figcaption className="mt-8 pt-6 border-t border-white/10">
              <p className="font-sans text-sm tracking-wider">{t.author}</p>
              <p className="font-sans text-[10px] uppercase tracking-[0.3em] opacity-50 mt-1">
                {t.location}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
