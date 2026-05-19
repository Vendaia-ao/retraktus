import { motion } from "motion/react";
import TextAnimate from "./TextAnimate";
import CinematicReveal from "./CinematicReveal";

const services = [
  {
    title: "Fotografia de Eventos",
    description: "Cada olhar, cada detalhe e cada batida de coração congelados no tempo. Cobrimos casamentos, noivados, aniversários, batizados, chás e eventos corporativos em Luanda e Huambo com excelência artística.",
    image: "/img2.jpeg",
  },
  {
    title: "Live Streaming (Transmissão)",
    description: "Conecte pessoas além das fronteiras. Transmitimos o seu evento corporativo ou social em tempo real com alta definição de áudio e vídeo, para que ninguém perca os momentos mais importantes.",
    image: "/img3.jpeg",
  },
  {
    title: "Videoconferência Corporativa",
    description: "Soluções integradas e robustas para reuniões híbridas, conferências, seminários e painéis interativos com equipamentos modernos de captação e transmissão.",
    image: "/img4.jpeg",
  },
  {
    title: "Cobertura Multimédia Completa",
    description: "O pacote completo de registo e transmissão. Combinamos fotografia profissional, captação de vídeo de cinema e streaming ao vivo para assegurar a documentação integral do seu evento.",
    image: "/img5.jpeg",
  }
];

export default function ServicesSection() {
  return (
    <section className="py-40 px-8 md:px-16 space-y-40">
      <header className="text-center mb-32">
        <span className="meta-tag">O que fazemos</span>
        <TextAnimate text="Nossos Serviços" className="text-5xl md:text-8xl justify-center mt-4" />
      </header>

      <div className="max-w-7xl mx-auto space-y-40 md:space-y-60">
        {services.map((service, i) => (
          <div 
            key={i} 
            className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 md:gap-24 items-center`}
          >
            {/* Texto */}
            <div className="w-full md:w-1/2 space-y-8">
              <span className="font-display text-[10px] tracking-[0.5em] text-white/40 uppercase">
                Serviço 0{i + 1}
              </span>
              <TextAnimate 
                text={service.title} 
                as="h3" 
                className="text-4xl md:text-6xl"
              />
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 0.6, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-lg font-sans font-light leading-relaxed max-w-md"
              >
                {service.description}
              </motion.p>
            </div>

            {/* Imagem */}
            <div className="w-full md:w-1/2">
              <CinematicReveal 
                src={service.image} 
                alt={service.title} 
                containerClassName="aspect-[4/5] md:aspect-video w-full shadow-2xl"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
