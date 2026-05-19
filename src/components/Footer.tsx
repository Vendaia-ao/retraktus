import { Link } from "@tanstack/react-router";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import logo from "@/assets/vibe-logo.png";

const socials = [
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/retraktus.ao/",
    label: "Instagram",
  },
  {
    icon: FaFacebookF,
    href: "https://web.facebook.com/profile.php?id=61564762120860",
    label: "Facebook",
  },
  {
    icon: FaWhatsapp,
    href: "https://wa.me/244935283238?text=Ol%C3%A1%20RETRAKTUS%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20vossos%20servi%C3%A7os.",
    label: "WhatsApp",
  },
];

const navLinks = [
  { name: "Início", path: "/" as const },
  { name: "Casamentos", path: "/casamentos" as const },
  { name: "Portfólio", path: "/portfolio" as const },
  { name: "História", path: "/sobre" as const },
  { name: "Contato", path: "/contato" as const },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-brand-cinematic/80 backdrop-blur-md mt-32">
      <div className="px-8 md:px-16 py-20 grid grid-cols-1 md:grid-cols-3 gap-16">
        <div>
          <div className="mb-4">
            <img src={logo} alt="RETRAKTUS" className="h-18 w-auto object-contain" />
          </div>
          <p className="font-sans text-sm opacity-60 leading-relaxed max-w-sm">
            Fotografia, Live e Videoconferência em Eventos. Registamos a essência e a emoção dos seus momentos mais importantes em Angola.
          </p>
        </div>

        <div>
          <p className="meta-tag">Navegação</p>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="font-sans text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="meta-tag">Sigam a nossa história</p>
          <div className="flex gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 flex items-center justify-center rounded-full border border-white/20 hover:border-white/80 hover:bg-white hover:text-black transition-all duration-500"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <p className="mt-8 font-sans text-xs opacity-50">
            Telefone: +244 945 420 968
            <br />
            WhatsApp: +244 935 283 238
            <br />
            Vila Estoril, Luanda · Angola
          </p>
        </div>
      </div>

      <div className="border-t border-white/5 px-8 md:px-16 py-6 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="font-sans text-[10px] uppercase tracking-[0.4em] opacity-40">
          © {new Date().getFullYear()} RETRAKTUS
        </p>
        <p className="font-serif italic text-xs opacity-40">
          Guardando emoções, eternizando momentos.
        </p>
      </div>
    </footer>
  );
}
