import { supabase } from "../components/lib/supabaseClient";
import { useState, useEffect } from "react";
import type { DetailsItem } from "../types/details";

function UseDetails(table: "tours" | "services", id: string | undefined) {
  const [item, setItem] = useState<DetailsItem | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    async function getItem() {
      try {
        const { data, error } = await supabase
          .from(table)
          .select("*")
          .eq("id", id)
          .maybeSingle();

        if (error) {
          throw error;
        }
        setItem(data);
      } catch {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    getItem();
  }, [table, id]);

  return { item, error, loading };
}

export default UseDetails;
