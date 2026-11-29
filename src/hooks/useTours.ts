import { useEffect, useState } from "react";
import { supabase } from "../components/lib/supabaseClient";
import type { Tour } from "../types/tours";

export function useTours() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const { data, error } = await supabase
        .from("tours")
        .select(
          "id, name, description, price, currency, days, duration_hours, max_people, image_url",
        )
        .order("name");

      if (cancelled) return;
      if (error) {
        setError(error.message);
      } else {
        setTours(data ?? []);
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);
  return { tours, loading, error };
}
