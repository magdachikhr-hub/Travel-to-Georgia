import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export interface AdminTour {
  id: string;
  name: string;
  price: number | null;
  currency: string | null;
  image_url: string | null;
}

interface AdminToursListProps {
  tours: AdminTour[];
  loading: boolean;
  error: string;
  onDeleted: () => void;
}

function AdminToursList({
  tours,
  loading,
  error,
  onDeleted,
}: AdminToursListProps) {
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = async (id: string) => {
    setDeleteError("");
    setDeletingId(id);

    const { data, error } = await supabase
      .from("tours")
      .delete()
      .eq("id", id)
      .select("id");

    setDeletingId(null);
    setConfirmId(null);

    if (error) {
      setDeleteError(error.message);
      return;
    }
    if (!data || data.length === 0) {
      setDeleteError("The tour was not deleted. Check that you are an admin.");
      return;
    }

    onDeleted();
  };

  if (loading) return <p className="mt-6 text-[14px]">Loading tours…</p>;
  if (error) return <p className="mt-6 text-[14px] text-red-600">{error}</p>;
  if (tours.length === 0) {
    return (
      <p className="mt-6 text-[14px] text-[#858585]">There are no tours yet.</p>
    );
  }

  return (
    <div className="mt-6 max-w-200 rounded-2xl border border-[#eeeeee] px-3">
      {tours.map((tour) => (
        <div
          key={tour.id}
          className="flex flex-wrap items-center gap-4 border-b border-[#eeeeee] py-3 last:border-b-0"
        >
          {tour.image_url ? (
            <img
              src={tour.image_url}
              alt={tour.name}
              className="h-14 w-20 flex-none rounded-lg object-cover"
            />
          ) : (
            <div className="h-14 w-20 flex-none rounded-lg bg-[#e6e6e6]" />
          )}

          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-bold text-[#333333]">{tour.name}</p>
            {tour.price !== null && (
              <p className="mt-1 text-[13px] text-[#858585]">
                {tour.price} {tour.currency}
              </p>
            )}
          </div>

          {confirmId === tour.id ? (
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-[#333333]">
                Delete this tour?
              </span>
              <button
                type="button"
                onClick={() => handleDelete(tour.id)}
                disabled={deletingId === tour.id}
                className="h-8 cursor-pointer rounded-[50px] bg-[#cc0000] px-4 text-[13px] font-semibold text-white disabled:opacity-60"
              >
                {deletingId === tour.id ? "Deleting..." : "Yes, delete"}
              </button>
              <button
                type="button"
                onClick={() => setConfirmId(null)}
                className="h-8 cursor-pointer rounded-[50px] border border-[#cccccc] bg-white px-4 text-[13px] font-semibold text-[#333333]"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmId(tour.id)}
              className="h-8 cursor-pointer rounded-[50px] border border-[#cc0000] bg-white px-4 text-[13px] font-semibold text-[#cc0000] hover:bg-[#cc0000] hover:text-white"
            >
              Delete
            </button>
          )}
        </div>
      ))}

      {deleteError && (
        <p className="pb-3 text-[12px] text-red-500">{deleteError}</p>
      )}
    </div>
  );
}

export default AdminToursList;
