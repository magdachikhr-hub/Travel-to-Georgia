import { supabase } from "../components/lib/supabaseClient";
import { useState, useEffect } from "react";
import type { Tour } from "../types/tours";

function UseTours() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function getTours() {
      try {
        const { data, error } = await supabase
          .from("tours")
          .select(
            "id, name, name_ka, description, description_ka, price, currency, days, days_ka, duration_hours, max_people, image_url",
          )
          .order("name");

        if (error) {
          throw error;
        }
        if (!data) return;
        setTours(data);
      } catch (error) {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    getTours();
  }, []);

  return { tours, error, loading };
}

export default UseTours;
