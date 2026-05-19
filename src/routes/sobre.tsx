import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import TextAnimate from "@/components/TextAnimate";
import CinematicReveal from "@/components/CinematicReveal";

export const Route = createFileRoute("/sobre")({
  component: About,
  head: () => ({
    meta: [
      { title: "Nossa Essência — RETRAKTUS Angola" },
      {
        name: "description",
        content:
          "Conheça a essência da RETRAKTUS. Atuamos em Luanda e Huambo, registando a essência e a emoção dos seus momentos mais importantes em Angola.",
      },
      { property: "og:title", content: "Nossa Essência — RETRAKTUS Angola" },
    ],
  }),
});

function About() {
  return (
    <div className="relative pt-40 px-8 md:px-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
        <div className="md:col-span-5 md:sticky md:top-40 space-y-8">
          <TextAnimate text="Nossa Essência" className="text-6xl md:text-8xl" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1.2 }}
            className="text-lg leading-relaxed font-sans font-light"
          >
            A RETRAKTUS nasceu da paixão por capturar e transmitir momentos irrepetíveis. Mais do que fotografia, live streaming e videoconferências, criamos memórias indeléveis.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-sm leading-relaxed font-sans font-light"
          >
            Sediados em Angola, levamos a nossa perícia técnica e sensibilidade artística a Luanda e ao Huambo. Apoiamos casais no seu dia mais especial e empresas nas suas comunicações corporativas mais críticas.
          </motion.p>
          
          {/* E-E-A-T & GEO Structured Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="pt-8 border-t border-white/10 space-y-4"
          >
            <h3 className="font-serif text-xl italic opacity-80">A RETRAKTUS em Números</h3>
            <table className="w-full text-left text-sm opacity-60">
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="py-2 font-display uppercase tracking-wider text-[9px]">Cobertura Geográfica</td>
                  <td className="py-2 text-right font-sans">Luanda e Huambo, Angola</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 font-display uppercase tracking-wider text-[9px]">Eventos Registados</td>
                  <td className="py-2 text-right font-sans">Mais de 150 eventos corporativos e sociais</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 font-display uppercase tracking-wider text-[9px]">Transmissões em Direto</td>
                  <td className="py-2 text-right font-sans">Redundância de sinal 4G/5G integrada</td>
                </tr>
              </tbody>
            </table>
            <p className="text-[9px] opacity-40 font-sans mt-4">Última atualização: 19 de Maio de 2026</p>
          </motion.div>
        </div>

        <div className="md:col-span-7 space-y-40 pb-40">
          <CinematicReveal
            src="/img12.jpeg"
            alt="Bastidores de filmagens e fotografia RETRAKTUS"
            containerClassName="aspect-[4/5]"
          />
          <div className="font-serif text-2xl md:text-3xl italic opacity-80 leading-relaxed pl-6 border-l-2 border-white/20">
            <p>
              "A fotografia é a única linguagem que pode ser entendida em qualquer lugar do mundo."
            </p>
            <cite className="block text-right text-xs font-display uppercase tracking-widest mt-4 opacity-50 not-italic">
              — Bruno Barbey, Fotógrafo de Renome da Magnum Photos
            </cite>
          </div>
          <CinematicReveal
            src="/img13.jpeg"
            alt="Visão cinematográfica e streaming profissional de alta definição"
            containerClassName="aspect-video"
          />
        </div>
      </div>
    </div>
  );
}
