import { useEffect, useState } from "react";
import {
  getAll,
  subscribe,
  type Reservation,
} from "@/lib/reservations-store";

export function useReservations(): Reservation[] {
  const [items, setItems] = useState<Reservation[]>([]);

  useEffect(() => {
    setItems(getAll());
    const unsub = subscribe(() => setItems(getAll()));
    return unsub;
  }, []);

  return items;
}

export function useConfirmedDates(): Set<string> {
  const items = useReservations();
  return new Set(items.filter((r) => r.status === "confirmed").map((r) => r.weddingDate));
}
