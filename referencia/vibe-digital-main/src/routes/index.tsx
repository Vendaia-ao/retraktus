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
      { title: "Vibe Digital Entertainment — Cinematografia de Casamentos em Angola" },
      {
        name: "description",
        content:
          "Cinematografia de casamentos premium em Angola. Localizados no Zango 1, Luanda. Criamos memórias inesquecíveis com qualidade de cinema.",
      },
      { property: "og:title", content: "Vibe Digital Entertainment — Angola" },
      {
        property: "og:description",
        content: "Muito mais do que imagens. A arte do legado em Luanda, Zango 1.",
      },
      { name: "keywords", content: "casamento angola, cinematografia, luanda, zango 1, video de casamento, vibe digital" },
    ],
  }),
});

const heroImages = ["/imgs/heros.jpg", "/imgs/heros2.jpg", "/imgs/heros4.jpg"];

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
              alt="Hero Background"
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
            Vibe Digital Entertainment apresenta
          </motion.span>
          <TextAnimate
            text="Muito mais do que imagens"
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
              Cinematografia de Casamentos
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
            src="/imgs/img1.jpg"
            alt="Intimate Moment"
            containerClassName="aspect-[4/5] w-full max-w-md mx-auto"
          />
        </div>
        <div className="order-1 md:order-2 space-y-8">
          <span className="meta-tag">Manifesto</span>
          <TextAnimate
            text="A arte de sentir, antes de ver."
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
            Não capturamos apenas imagens. Documentamos a energia, a respiração presa, a
            lágrima que cai antes do "sim". Na Vibe Digital, cada casamento é um roteiro
            único que merece ser contado com a grandiosidade de um cinema.
          </motion.p>
        </div>
      </section>

      {/* Triple Image Reveal Section */}
      <section className="py-20">
        <div className="text-center mb-10">
          <span className="meta-tag">Perspetivas</span>
        </div>
        <TripleImageSection images={["/imgs/img10.jpg", "/imgs/img11.jpg", "/imgs/img12.jpg"]} />
      </section>

      {/* Services Section */}
      <ServicesSection />

      {/* Featured Highlight Section */}
      <section className="mt-20 mb-0 px-8 md:px-16">
        <div className="text-center mb-12">
          <span className="meta-tag">Destaque</span>
        </div>
        <CinematicReveal
          src="/imgs/img9.jpg"
          alt="Wedding Highlight"
          containerClassName="aspect-video w-full max-w-5xl mx-auto"
        />
      </section>

      {/* Fixed Center + Horizontal Scroll Section */}
      <section className="pt-0 pb-20 bg-brand-cinematic">
        <div className="text-center mb-12 pt-20">
          <span className="meta-tag">Galeria Dinâmica</span>
        </div>
        <FixedCenterSection 
          centerImage="/imgs/img13.jpg" 
          backgroundImages={["/imgs/img14.jpg", "/imgs/img15.jpg", "/imgs/img6.jpg", "/imgs/img7.jpg"]} 
        />
      </section>

      <Testimonials />

      <ReservationForm />
    </div>
  );
}
