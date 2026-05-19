import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
  useLocation,
} from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "@/components/Navbar";
import CinemaBackground from "@/components/CinemaBackground";
import Footer from "@/components/Footer";
import FloatingCinemaParticles from "@/components/FloatingCinemaParticles";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-cinematic px-4 text-white">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-serif font-light">404</h1>
        <h2 className="mt-4 text-xl font-display tracking-[0.3em] uppercase opacity-70">
          Página não encontrada
        </h2>
        <p className="mt-4 text-sm opacity-50">
          A cena que procura não está no roteiro.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-white text-black px-6 py-3 text-[10px] font-display uppercase tracking-[0.4em]"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootComponent() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen flex flex-col">
      <HeadContent />
      <CinemaBackground />
      <FloatingCinemaParticles />
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />

      <motion.div
        key={`overlay-${location.pathname}`}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="fixed inset-0 bg-brand-cinematic z-[2000] pointer-events-none"
      />
      <Scripts />
    </div>
  );
}
