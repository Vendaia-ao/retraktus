import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import logo from "@/assets/vibe-logo.png";

const navItems = [
  { name: "Início", path: "/" },
  { name: "Casamentos", path: "/casamentos" },
  { name: "Portfólio", path: "/portfolio" },
  { name: "História", path: "/sobre" },
  { name: "Contato", path: "/contato" },
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <nav className="fixed top-0 left-0 w-full z-[1000] py-5 md:py-6 px-6 md:px-16 flex justify-between items-center bg-gradient-to-b from-black/80 via-black/40 to-transparent">
      <Link to="/" aria-label="Vibe Digital — Início" className="block relative z-[1100]">
        <motion.img
          src={logo}
          alt="Vibe Digital Entertainment"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-10 md:h-14 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
        />
      </Link>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-10">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={cn(
                "relative font-sans text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-100 text-white",
                location.pathname === item.path ? "opacity-100" : "opacity-60",
              )}
            >
              {item.name}
              {location.pathname === item.path && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 w-full h-[1px] bg-white translate-y-1"
                />
              )}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden relative z-[1100] text-white p-2"
        aria-label="Menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-brand-cinematic z-[1050] flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center gap-8">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className={cn(
                      "font-serif italic text-4xl text-white transition-opacity",
                      location.pathname === item.path ? "opacity-100" : "opacity-40"
                    )}
                  >
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-12 text-center"
            >
              <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-white">
                Vibe Digital Entertainment
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
