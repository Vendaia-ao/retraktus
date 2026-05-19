// In-memory reservations store (persisted in localStorage so admin can act on them).
// No backend yet — all interaction is client-side per request.

export type ReservationStatus = "pending" | "confirmed" | "rejected";

export type Reservation = {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  weddingDate: string; // YYYY-MM-DD
  location: string;
  guests: string;
  message: string;
  status: ReservationStatus;
  createdAt: number;
};

const STORAGE_KEY = "retraktus.reservations.v1";

type Listener = (items: Reservation[]) => void;
const listeners = new Set<Listener>();

function read(): Reservation[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Reservation[]) : [];
  } catch {
    return [];
  }
}

function write(items: Reservation[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  listeners.forEach((l) => l(items));
}

export function getAll(): Reservation[] {
  return read().sort((a, b) => b.createdAt - a.createdAt);
}

export function getConfirmedDates(): string[] {
  return read()
    .filter((r) => r.status === "confirmed")
    .map((r) => r.weddingDate);
}

export function isDateBlocked(dateISO: string): boolean {
  return getConfirmedDates().includes(dateISO);
}

export function addReservation(
  data: Omit<Reservation, "id" | "status" | "createdAt">,
): Reservation {
  const reservation: Reservation = {
    ...data,
    id: crypto.randomUUID(),
    status: "pending",
    createdAt: Date.now(),
  };
  const items = read();
  items.push(reservation);
  write(items);
  return reservation;
}

export function setStatus(id: string, status: ReservationStatus) {
  const items = read().map((r) => (r.id === id ? { ...r, status } : r));
  write(items);
}

export function removeReservation(id: string) {
  write(read().filter((r) => r.id !== id));
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  // Cross-tab sync via storage event
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener(read());
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}
