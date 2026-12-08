import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

function AdminRoute() {
  const [status, setStatus] = useState<"loading" | "admin" | "denied">(
    "loading",
  );

  useEffect(() => {
    const checkAdmin = async () => {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session) {
        setStatus("denied");
        return;
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .single();

      if (error) {
        console.error("Admin check failed:", error);
        setStatus("denied");
        return;
      }

      setStatus(profile.role === "admin" ? "admin" : "denied");
    };

    checkAdmin();
  }, []);

  if (status === "loading") return null;
  if (status === "denied") return <Navigate to="/" replace />;

  return <Outlet />;
}

export default AdminRoute;
