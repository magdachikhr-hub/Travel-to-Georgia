import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import AddTourForm from "./AddTourForm";
import AdminToursList, { type AdminTour } from "./AdminTourList";

function Admin() {
  const [tours, setTours] = useState<AdminTour[]>([]);
  const [loading, setLoading] = useState(true);
  const [accessLoading, setAccessLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState("");

  const loadTours = useCallback(async () => {
    const { data, error } = await supabase
      .from("tours")
      .select("id, name, price, currency, image_url")
      .order("name");

    if (error) {
      setError("Could not load the tours.");
    } else {
      setTours(data as AdminTour[]);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
          setError("You must be logged in.");
          return;
        }

        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();

        if (profileError || profile?.role !== "admin") {
          setError("You are not authorized to access this page.");
          return;
        }

        setIsAdmin(true);

        await loadTours();
      } catch (error) {
        console.error("Admin check error:", error);
        setError("Something went wrong. Please try again.");
      } finally {
        setAccessLoading(false);
        setLoading(false);
      }
    };

    checkAdmin();
  }, [loadTours]);

  if (accessLoading) {
    return <p>Checking permissions...</p>;
  }

  if (!isAdmin) {
    return (
      <main className="mx-auto mt-25 min-h-screen max-w-295 px-6 py-8">
        <h1 className="text-[24px] font-extrabold text-[#333333]">
          Access Denied
        </h1>
        <p className="mt-4 text-gray-600">{error}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto mt-25 min-h-screen max-w-295 px-6 py-8 lg:mt-30 lg:px-7.5 lg:py-10">
      <h1 className="text-[24px] font-extrabold text-[#333333]">Admin Panel</h1>

      <section className="mt-10">
        <h2 className="text-[20px] font-bold text-[#333333]">Add a tour</h2>
        <AddTourForm onAdded={loadTours} />
      </section>

      <section className="mb-25 mt-16 lg:mb-35">
        <h2 className="text-[20px] font-bold text-[#333333]">Tours</h2>

        <AdminToursList
          tours={tours}
          loading={loading}
          error={error}
          onDeleted={loadTours}
        />
      </section>
    </main>
  );
}

export default Admin;
