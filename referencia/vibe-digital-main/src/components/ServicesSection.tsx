import { motion } from "motion/react";
import TextAnimate from "./TextAnimate";
import CinematicReveal from "./CinematicReveal";

const services = [
  {
    title: "Filme de Casamento",
    description: "A obra-mestra. Um filme cinematográfico que narra a vossa história com profundidade, capturando cada emoção e detalhe com a grandiosidade que o vosso dia merece.",
    image: "/imgs/img2.jpg",
  },
  {
    title: "Teaser Cinematográfico",
    description: "A essência em poucos minutos. Um trailer vibrante e emocionante, perfeito para partilhar com o mundo e reviver a energia do grande dia instantaneamente.",
    image: "/imgs/img3.jpg",
  },
  {
    title: "Cobertura Documental",
    description: "Sem filtros, apenas verdade. Um registo natural e espontâneo dos momentos que muitas vezes passam despercebidos, focando na pureza da celebração.",
    image: "/imgs/img4.jpg",
  },
  {
    title: "Same Day Edit",
    description: "A magia acontece agora. Editamos e exibimos os momentos mais marcantes da cerimónia durante a própria festa, elevando a emoção de todos os presentes.",
    image: "/imgs/img5.jpg",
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
