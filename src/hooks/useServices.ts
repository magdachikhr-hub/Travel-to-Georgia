import { supabase } from "../components/lib/supabaseClient";
import { useState, useEffect } from "react";
import type { Service } from "../types/services";

function UseServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function getServices() {
      try {
        const { data, error } = await supabase.from("services").select("*");

        if (error) {
          throw error;
        }
        if (!data) return;
        setServices(data);
      } catch {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    getServices();
  }, []);

  return { services, error, loading };
}

export default UseServices;
