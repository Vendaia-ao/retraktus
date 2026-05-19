import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import TextAnimate from "@/components/TextAnimate";

export const Route = createFileRoute("/contato")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contacto — RETRAKTUS Angola" },
      {
        name: "description",
        content:
          "Reserve a sua data. Contacte a RETRAKTUS para cobertura de fotografia profissional, live streaming e videoconferência em Luanda e Huambo, Angola.",
      },
      { property: "og:title", content: "Contacto — RETRAKTUS" },
    ],
  }),
});

function Contact() {
  return (
    <div className="relative pt-40 px-8 md:px-16 min-h-screen flex flex-col justify-center items-center pb-20">
      <header className="text-center mb-20">
        <TextAnimate
          text="Reserve a sua data"
          className="text-5xl md:text-9xl mb-8 justify-center"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-xs tracking-[0.5em] uppercase"
        >
          Disponibilidade limitada para experiências exclusivas em Angola
        </motion.p>
      </header>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="w-full max-w-2xl space-y-12"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="group space-y-2 border-b border-white/10 focus-within:border-white transition-colors py-4">
            <label className="block font-display text-[0.6rem] uppercase tracking-widest opacity-40">
              Seu Nome / Empresa
            </label>
            <input
              type="text"
              className="w-full bg-transparent border-none outline-none text-xl font-serif py-2 text-white placeholder:text-white/30"
              placeholder="Ex: Maria & João / Empresa Lda"
            />
          </div>
          <div className="group space-y-2 border-b border-white/10 focus-within:border-white transition-colors py-4">
            <label className="block font-display text-[0.6rem] uppercase tracking-widest opacity-40">
              E-mail
            </label>
            <input
              type="email"
              className="w-full bg-transparent border-none outline-none text-xl font-serif py-2 text-white placeholder:text-white/30"
              placeholder="contacto@exemplo.com"
            />
          </div>
        </div>

        <div className="group space-y-2 border-b border-white/10 focus-within:border-white transition-colors py-4">
          <label className="block font-display text-[0.6rem] uppercase tracking-widest opacity-40">
            A Mensagem
          </label>
          <textarea
            rows={4}
            className="w-full bg-transparent border-none outline-none text-xl font-serif py-2 resize-none text-white placeholder:text-white/30"
            placeholder="Conte-nos sobre o seu projeto ou celebração..."
          />
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-6 bg-white text-black font-display text-xs uppercase tracking-[0.4em] font-medium"
        >
          Enviar Mensagem
        </motion.button>
      </motion.form>

      <footer className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl text-center md:text-left opacity-40 text-xs tracking-widest font-display">
        <div>
          <p className="mb-2">Localização</p>
          <p>Vila Estoril, Luanda</p>
          <p>Angola</p>
        </div>
        <div className="text-center">
          <p className="mb-2">Redes Sociais</p>
          <div className="flex justify-center gap-4">
            <a href="https://www.instagram.com/retraktus.ao/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Instagram
            </a>
            <a href="https://web.facebook.com/profile.php?id=61564762120860" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Facebook
            </a>
          </div>
        </div>
        <div className="md:text-right">
          <p className="mb-2">Contactos</p>
          <p>Tel: +244 945 420 968</p>
          <p>WhatsApp: +244 935 283 238</p>
        </div>
      </footer>
    </div>
  );
}
