import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { Check, X, Trash2, Calendar, Mail, Phone, MapPin, Users } from "lucide-react";
import { useReservations } from "@/hooks/use-reservations";
import { setStatus, removeReservation, type ReservationStatus } from "@/lib/reservations-store";

export const Route = createFileRoute("/admin")({
  component: Admin,
  head: () => ({
    meta: [
      { title: "Back Office — Vibe Digital" },
      { name: "description", content: "Gestão de reservas." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

const tabs: { id: "all" | ReservationStatus; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "pending", label: "Pendentes" },
  { id: "confirmed", label: "Confirmadas" },
  { id: "rejected", label: "Rejeitadas" },
];

function Admin() {
  const all = useReservations();
  const [tab, setTab] = useState<"all" | ReservationStatus>("pending");

  const filtered = useMemo(
    () => (tab === "all" ? all : all.filter((r) => r.status === tab)),
    [all, tab],
  );

  const counts = useMemo(
    () => ({
      all: all.length,
      pending: all.filter((r) => r.status === "pending").length,
      confirmed: all.filter((r) => r.status === "confirmed").length,
      rejected: all.filter((r) => r.status === "rejected").length,
    }),
    [all],
  );

  return (
    <div className="relative pt-32 pb-32 px-6 md:px-16 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <p className="meta-tag">Vibe Digital · Back Office</p>
            <h1 className="font-serif italic text-5xl md:text-7xl">Reservas</h1>
            <p className="opacity-60 mt-3 max-w-lg font-sans">
              Gestão local das pré-reservas recebidas. Datas confirmadas ficam automaticamente
              bloqueadas no formulário público.
            </p>
          </div>
          <Link
            to="/"
            className="font-display text-[10px] uppercase tracking-[0.4em] opacity-60 hover:opacity-100 transition"
          >
            ← Voltar ao site
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-10 border-b border-white/10">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={[
                "relative px-5 py-3 font-display uppercase text-[10px] tracking-[0.3em] transition",
                tab === t.id ? "text-white" : "text-white/40 hover:text-white/70",
              ].join(" ")}
            >
              {t.label}
              <span className="ml-2 opacity-50">({counts[t.id]})</span>
              {tab === t.id && (
                <motion.span
                  layoutId="admin-tab"
                  className="absolute -bottom-px left-0 right-0 h-px bg-white"
                />
              )}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="border border-white/10 bg-white/[0.02] backdrop-blur-md p-16 text-center">
            <p className="font-serif italic text-2xl opacity-70">Sem reservas nesta categoria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AnimatePresence>
              {filtered.map((r) => (
                <motion.article
                  key={r.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="border border-white/10 bg-white/[0.02] backdrop-blur-md p-6 md:p-8 flex flex-col gap-5"
                >
                  <header className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-2xl">{r.name}</h2>
                      <p className="font-display text-[10px] uppercase tracking-[0.3em] opacity-50 mt-1">
                        {r.serviceType}
                      </p>
                    </div>
                    <StatusBadge status={r.status} />
                  </header>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-sans">
                    <Info icon={Calendar} label="Data">
                      {format(new Date(r.weddingDate), "d 'de' MMMM 'de' yyyy", { locale: pt })}
                    </Info>
                    <Info icon={Mail} label="E-mail">
                      <a href={`mailto:${r.email}`} className="hover:text-white">
                        {r.email}
                      </a>
                    </Info>
                    {r.phone && (
                      <Info icon={Phone} label="Telemóvel">
                        {r.phone}
                      </Info>
                    )}
                    {r.location && (
                      <Info icon={MapPin} label="Local">
                        {r.location}
                      </Info>
                    )}
                    {r.guests && (
                      <Info icon={Users} label="Convidados">
                        {r.guests}
                      </Info>
                    )}
                  </dl>

                  {r.message && (
                    <p className="text-sm opacity-70 leading-relaxed border-l-2 border-white/20 pl-4 italic">
                      "{r.message}"
                    </p>
                  )}

                  <p className="font-display text-[9px] uppercase tracking-[0.3em] opacity-30">
                    Recebido em {format(new Date(r.createdAt), "d MMM yyyy · HH:mm", { locale: pt })}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                    {r.status !== "confirmed" && (
                      <button
                        onClick={() => setStatus(r.id, "confirmed")}
                        className="flex items-center gap-2 px-4 py-2 bg-white text-black font-display text-[10px] uppercase tracking-[0.3em] hover:bg-white/90 transition"
                      >
                        <Check className="w-3 h-3" /> Confirmar
                      </button>
                    )}
                    {r.status !== "rejected" && (
                      <button
                        onClick={() => setStatus(r.id, "rejected")}
                        className="flex items-center gap-2 px-4 py-2 border border-white/20 font-display text-[10px] uppercase tracking-[0.3em] hover:border-white/60 transition"
                      >
                        <X className="w-3 h-3" /> Rejeitar
                      </button>
                    )}
                    {r.status !== "pending" && (
                      <button
                        onClick={() => setStatus(r.id, "pending")}
                        className="flex items-center gap-2 px-4 py-2 border border-white/10 font-display text-[10px] uppercase tracking-[0.3em] opacity-70 hover:opacity-100 transition"
                      >
                        Reabrir
                      </button>
                    )}
                    <button
                      onClick={() => {
                        if (confirm("Eliminar esta reserva?")) removeReservation(r.id);
                      }}
                      className="ml-auto flex items-center gap-2 px-3 py-2 text-white/40 hover:text-white transition"
                      aria-label="Eliminar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: ReservationStatus }) {
  const map: Record<ReservationStatus, { label: string; className: string }> = {
    pending: { label: "Pendente", className: "border-white/30 text-white/70" },
    confirmed: { label: "Confirmada", className: "bg-white text-black border-white" },
    rejected: { label: "Rejeitada", className: "border-white/10 text-white/30 line-through" },
  };
  const s = map[status];
  return (
    <span
      className={`shrink-0 border px-3 py-1 font-display text-[9px] uppercase tracking-[0.3em] ${s.className}`}
    >
      {s.label}
    </span>
  );
}

function Info({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Calendar;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-3.5 h-3.5 mt-1 opacity-40 shrink-0" />
      <div>
        <p className="font-display text-[9px] uppercase tracking-[0.3em] opacity-40">{label}</p>
        <p className="text-white/90">{children}</p>
      </div>
    </div>
  );
}
