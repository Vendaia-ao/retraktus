import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import TextAnimate from "@/components/TextAnimate";
import CinematicReveal from "@/components/CinematicReveal";
import Testimonials from "@/components/Testimonials";
import ReservationForm from "@/components/ReservationForm";
import TripleImageSection from "@/components/TripleImageSection";
import FixedCenterSection from "@/components/FixedCenterSection";
import ServicesSection from "@/components/ServicesSection";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "RETRAKTUS — Fotografia, Live e Videoconferência em Angola" },
      {
        name: "description",
        content:
          "Fotografia profissional, transmissões live streaming e videoconferências em Angola. Atuamos em Luanda e Huambo, eternizando eventos sociais e corporativos.",
      },
      { property: "og:title", content: "RETRAKTUS — Fotografia e Live em Angola" },
      {
        property: "og:description",
        content: "Eternizamos momentos com sensibilidade e tecnologia. Atendimento premium em Luanda e Huambo.",
      },
      { name: "keywords", content: "fotografia angola, live streaming angola, videoconferencia luanda, retraktus, fotografia huambo, transmissao ao vivo angola, eventos corporativos luanda, casamentos angola" },
    ],
  }),
});

const heroImages = ["/img1.jpeg", "/img25.jpeg", "/img26.jpeg"];

function Home() {
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentHero}
              src={heroImages[currentHero]}
              alt="RETRAKTUS Eventos e Coberturas Multimédia"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-cinematic via-transparent to-black/30" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 flex flex-col items-center justify-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="meta-tag mb-4"
          >
            RETRAKTUS apresenta
          </motion.span>
          <TextAnimate
            text="Guardando emoções, eternizando momentos"
            className="text-4xl md:text-7xl lg:text-8xl mb-10 justify-center h-auto leading-[1.05]"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 1, duration: 2 }}
            className="flex items-center gap-10 justify-center"
          >
            <div className="h-px w-12 bg-white/40" />
            <p className="font-sans text-[11px] tracking-[0.4em] uppercase">
              Fotografia · Live · Videoconferência
            </p>
            <div className="h-px w-12 bg-white/40" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <div className="w-px h-20 bg-gradient-to-b from-white/40 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Manifest Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center py-40 px-8 md:px-16 bg-brand-cinematic/30">
        <div className="order-2 md:order-1">
          <CinematicReveal
            src="/img1.jpeg"
            alt="Registo fotográfico de momentos únicos pela RETRAKTUS"
            containerClassName="aspect-[4/5] w-full max-w-md mx-auto"
          />
        </div>
        <div className="order-1 md:order-2 space-y-8">
          <span className="meta-tag">Manifesto</span>
          <TextAnimate
            text="A arte do detalhe. A verdade do instante."
            as="h2"
            className="text-4xl md:text-6xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.7, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-lg leading-relaxed font-sans font-light"
          >
            Não capturamos apenas imagens. Documentamos a energia, o profissionalismo dos eventos corporativos, a emoção de um casamento e a proximidade que as transmissões em direto proporcionam. Na RETRAKTUS, cada serviço é executado com dedicação absoluta em Luanda e no Huambo.
          </motion.p>
        </div>
      </section>

      {/* Triple Image Reveal Section */}
      <section className="py-20">
        <div className="text-center mb-10">
          <span className="meta-tag">Perspetivas</span>
        </div>
        <TripleImageSection images={["/img10.jpeg", "/img11.jpeg", "/img12.jpeg"]} />
      </section>

      {/* Services Section */}
      <ServicesSection />

      {/* Featured Highlight Section */}
      <section className="mt-20 mb-0 px-8 md:px-16">
        <div className="text-center mb-12">
          <span className="meta-tag">Destaque</span>
        </div>
        <CinematicReveal
          src="/img9.jpeg"
          alt="Destaque da cobertura fotográfica de eventos premium"
          containerClassName="aspect-video w-full max-w-5xl mx-auto"
        />
      </section>

      {/* Fixed Center + Horizontal Scroll Section */}
      <section className="pt-0 pb-20 bg-brand-cinematic">
        <div className="text-center mb-12 pt-20">
          <span className="meta-tag">Galeria Dinâmica</span>
        </div>
        <FixedCenterSection 
          centerImage="/img13.jpeg" 
          backgroundImages={["/img14.jpeg", "/img15.jpeg", "/img6.jpeg", "/img7.jpeg"]} 
        />
      </section>

      <Testimonials />

      {/* FAQ Section for SEO / GEO Checklist */}
      <section className="py-28 border-t border-white/10 max-w-4xl mx-auto px-8">
        <div className="text-center mb-16">
          <span className="meta-tag">Dúvidas Frequentes</span>
          <h2 className="font-serif italic text-4xl md:text-6xl mt-4">Perguntas Frequentes</h2>
          <p className="font-sans text-sm opacity-50 mt-4">
            Respostas claras e diretas sobre o nosso funcionamento e serviços.
          </p>
        </div>

        <div className="space-y-8 font-sans">
          <div className="border-b border-white/5 pb-6">
            <h3 className="text-lg font-medium mb-2 text-white">Quais as províncias atendidas pela RETRAKTUS?</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              Dispomos de cobertura e atendimento completo em Luanda e no Huambo, Angola. Deslocamos a nossa equipa e infraestrutura técnica de transmissão para cobrir eventos em ambas as regiões.
            </p>
          </div>
          <div className="border-b border-white/5 pb-6">
            <h3 className="text-lg font-medium mb-2 text-white">Que tipos de eventos vocês realizam?</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              Cobrimos eventos corporativos (videoconferências, palestras, painéis, lives de ativação de marca) e celebrações sociais privadas (casamentos, noivados, aniversários, batizados, pré-wedding e chás de bebé ou panela).
            </p>
          </div>
          <div className="border-b border-white/5 pb-6">
            <h3 className="text-lg font-medium mb-2 text-white">Como garantem a estabilidade do Live Streaming?</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              Para todas as transmissões ao vivo, utilizamos modems industriais e tecnologia de agregação de redes (bonding) 4G/5G com múltiplos operadores locais. Isto garante internet estável, segura e sem cortes, mesmo em locais sem infraestrutura de cabo.
            </p>
          </div>
          <div className="border-b border-white/5 pb-6">
            <h3 className="text-lg font-medium mb-2 text-white">Como solicitar um orçamento ou agendar uma data?</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              Pode agendar o seu evento preenchendo o formulário de pré-reserva abaixo neste website. Se preferir um contacto direto, estamos disponíveis por telefone (+244 945 420 968) ou WhatsApp (+244 935 283 238).
            </p>
          </div>
        </div>
      </section>

      <ReservationForm />
    </div>
  );
}
