import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { format, addMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isBefore, isSameDay } from "date-fns";
import { pt } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Check, Lock } from "lucide-react";
import { addReservation } from "@/lib/reservations-store";
import { useConfirmedDates } from "@/hooks/use-reservations";

const services = [
  "Fotografia de Eventos (Casamento, Aniversário, etc.)",
  "Live Streaming (Transmissão ao Vivo)",
  "Videoconferência Corporativa / Reunião Híbrida",
  "Sessão Fotográfica (Pré-Wedding, Batizados, etc.)",
  "Cobertura Multimédia Integrada",
  "Outros Serviços",
];

function toISO(d: Date) {
  return format(d, "yyyy-MM-dd");
}

export default function ReservationForm() {
  const blocked = useConfirmedDates();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [month, setMonth] = useState(startOfMonth(today));
  const [selected, setSelected] = useState<Date | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: services[0],
    location: "",
    guests: "",
    message: "",
  });

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
    const arr: Date[] = [];
    let d = start;
    while (d <= end) {
      arr.push(d);
      d = addDays(d, 1);
    }
    return arr;
  }, [month]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    const iso = toISO(selected);
    if (blocked.has(iso)) return;
    if (!form.name.trim() || !form.email.trim()) return;

    addReservation({ ...form, weddingDate: iso });
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setSelected(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      serviceType: services[0],
      location: "",
      guests: "",
      message: "",
    });
  }

  return (
    <section
      id="reserva"
      className="relative my-40 px-8 md:px-16 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="meta-tag">Disponibilidade limitada</p>
          <h2 className="font-serif italic text-4xl md:text-6xl leading-tight">
            Pré-reserve a sua data
          </h2>
          <p className="font-sans opacity-60 mt-6 max-w-xl mx-auto leading-relaxed">
            Selecione uma data disponível e envie-nos os detalhes. As datas a sombreado já estão reservadas.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="border border-white/10 bg-white/[0.02] backdrop-blur-md p-12 text-center max-w-2xl mx-auto"
            >
              <div className="w-14 h-14 mx-auto rounded-full border border-white/30 flex items-center justify-center mb-6">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-serif italic text-3xl mb-4">Pedido recebido</h3>
              <p className="opacity-70 leading-relaxed mb-8">
                Recebemos a sua pré-reserva. Iremos analisá-la e responder em breve com a confirmação.
              </p>
              <button
                onClick={reset}
                className="inline-flex items-center justify-center bg-white text-black px-6 py-3 text-[10px] font-display uppercase tracking-[0.4em]"
              >
                Nova pré-reserva
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 border border-white/10 bg-white/[0.02] backdrop-blur-md p-8 md:p-12"
            >
              {/* Calendar */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <button
                    type="button"
                    onClick={() => setMonth(addMonths(month, -1))}
                    className="w-9 h-9 flex items-center justify-center border border-white/15 hover:border-white/60 transition-colors"
                    aria-label="Mês anterior"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <p className="font-display uppercase tracking-[0.3em] text-xs">
                    {format(month, "MMMM yyyy", { locale: pt })}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMonth(addMonths(month, 1))}
                    className="w-9 h-9 flex items-center justify-center border border-white/15 hover:border-white/60 transition-colors"
                    aria-label="Próximo mês"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-[10px] font-display uppercase tracking-widest opacity-40 mb-2">
                  {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((d) => (
                    <div key={d} className="text-center py-2">
                      {d}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {days.map((d) => {
                    const iso = toISO(d);
                    const inMonth = isSameMonth(d, month);
                    const past = isBefore(d, today);
                    const isBlocked = blocked.has(iso);
                    const isSelected = selected && isSameDay(d, selected);
                    const disabled = past || isBlocked || !inMonth;

                    return (
                      <button
                        type="button"
                        key={iso}
                        disabled={disabled}
                        onClick={() => setSelected(d)}
                        className={[
                          "relative aspect-square flex items-center justify-center text-sm font-sans transition-all",
                          !inMonth ? "opacity-20" : "",
                          past && inMonth ? "opacity-30 cursor-not-allowed" : "",
                          isBlocked
                            ? "bg-white/[0.03] text-white/30 cursor-not-allowed line-through"
                            : "",
                          !disabled && !isSelected
                            ? "hover:bg-white/10 cursor-pointer"
                            : "",
                          isSelected
                            ? "bg-white text-black font-medium"
                            : "",
                        ].join(" ")}
                        aria-label={iso}
                      >
                        {d.getDate()}
                        {isBlocked && (
                          <Lock className="absolute w-2.5 h-2.5 top-1 right-1 opacity-60" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap gap-4 text-[10px] font-display uppercase tracking-widest opacity-50">
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-white" /> Selecionada
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-white/[0.05] border border-white/10" /> Reservada
                  </span>
                </div>

                {selected && (
                  <p className="mt-6 font-serif italic opacity-80">
                    Data escolhida: <span className="text-white">{format(selected, "d 'de' MMMM 'de' yyyy", { locale: pt })}</span>
                  </p>
                )}
              </div>

              {/* Form fields */}
              <div className="space-y-6">
                <Field label="Seu nome">
                  <input
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Maria & João"
                    className="form-input"
                  />
                </Field>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Field label="E-mail">
                    <input
                      required
                      type="email"
                      maxLength={255}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="contato@exemplo.com"
                      className="form-input"
                    />
                  </Field>
                  <Field label="Telemóvel / WhatsApp">
                    <input
                      maxLength={30}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+244 9..."
                      className="form-input"
                    />
                  </Field>
                </div>

                <Field label="Tipo de serviço">
                  <select
                    value={form.serviceType}
                    onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                    className="form-input appearance-none cursor-pointer"
                  >
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-black">
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Field label="Localização">
                    <input
                      maxLength={120}
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="Ex: Luanda (Talatona), Huambo..."
                      className="form-input"
                    />
                  </Field>
                  <Field label="Nº de convidados">
                    <input
                      maxLength={10}
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      placeholder="120"
                      className="form-input"
                    />
                  </Field>
                </div>

                <Field label="Conte-nos sobre o vosso dia">
                  <textarea
                    rows={3}
                    maxLength={1000}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Estilo, momentos importantes, expectativas..."
                    className="form-input resize-none"
                  />
                </Field>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  disabled={!selected}
                  className="w-full py-5 bg-white text-black font-display text-xs uppercase tracking-[0.4em] font-medium disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  {selected ? "Enviar pré-reserva" : "Selecione uma data"}
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="group space-y-2 border-b border-white/10 focus-within:border-white transition-colors py-2">
      <label className="block font-display text-[0.6rem] uppercase tracking-widest opacity-40">
        {label}
      </label>
      {children}
    </div>
  );
}
