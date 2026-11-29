import { useRef, useState } from "react";
import { useTours } from "../hooks/useTours";
import type { Tour } from "../types/tours";

function formatDays(days: string[]): string {
  if (days.length === 0) return "To be decided";
  if (days.length === 7) return "Every day";
  if (days.length === 1) return days[0];
  return days.map((d) => d.slice(0, 3)).join(", ");
}

interface TourCardProps {
  tour: Tour;
}

function TourCard({ tour }: TourCardProps) {
  return (
    <div className="w-67.5 h-127.5 ">
      {tour.image_url ? (
        <img
          src={tour.image_url}
          alt={tour.name}
          className="h-81.25 w-65 rounded-2xl object-cover"
        />
      ) : (
        <div className="h-81.25 w-65 rounded-2xl bg-[#e6e6e6]" />
      )}

      <h3 className="mt-3 line-clamp-2 h-12 text-[18px] font-bold leading-6 text-[#3b3b3b]">
        {tour.name}
      </h3>

      <p className="mt-2 flex h-7 items-baseline gap-2 text-[14px] text-[#3b3b3b]">
        from
        <span className="text-[20px] font-bold text-[#f7900a]">
          {tour.price} {tour.currency}
        </span>
      </p>

      <div className="mt-2 flex h-4 items-center justify-between gap-2 text-[11px] font-semibold uppercase text-[#f7900a]">
        <span className="flex min-w-0 items-center gap-1">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M3 9h18M8 2v4M16 2v4" />
          </svg>
          <span className="truncate">{formatDays(tour.days)}</span>
        </span>

        <span className="flex flex-none items-center gap-1">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
            <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.4c2.2.6 3.5 2.6 3.5 5.6" />
          </svg>
          Up to {tour.max_people}
        </span>
      </div>

      <p className="mt-2 line-clamp-3 h-13.5 text-[14px] leading-4.5 text-[#555]">
        {tour.description}
      </p>
    </div>
  );
}

function PopularTours() {
  const { tours, loading, error } = useTours();
  const rowRef = useRef<HTMLDivElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);

  const CARD_STEP = 284;

  const scrollRow = (direction: "left" | "right") => {
    rowRef.current?.scrollBy({
      left: direction === "left" ? -CARD_STEP * 2 : CARD_STEP * 2,
      behavior: "smooth",
    });
  };

  const updateArrows = () => {
    const row = rowRef.current;
    if (!row) return;
    setCanGoBack(row.scrollLeft > 0);
    setCanGoForward(row.scrollLeft + row.clientWidth < row.scrollWidth - 1);
  };

  if (loading) return <p className="p-6">Loading tours…</p>;
  if (error)
    return <p className="p-6 text-red-600">Could not load tours: {error}</p>;

  return (
    <section className="mx-auto max-w-295 my-20 lg:mt-27.5 md:mt-20 px-7.5">
      <div className="flex items-center justify-between mb-15">
        <h2 className="md:text-[28px] text-[22px] font-bold text-[#333333]">
          Explore Our Popular Destinations
        </h2>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => scrollRow("left")}
            disabled={!canGoBack}
            aria-label="Previous tours"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border-0 bg-[#f7900a] text-white disabled:cursor-not-allowed disabled:bg-[#e6e6e6] disabled:text-[#8a8a8a]"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 6-6 6 6 6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => scrollRow("right")}
            disabled={!canGoForward}
            aria-label="Next tours"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border-0 bg-[#f7900a] text-white disabled:cursor-not-allowed disabled:bg-[#e6e6e6] disabled:text-[#8a8a8a]"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        onScroll={updateArrows}
        className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {tours.map((tour) => (
          <div key={tour.id} className="flex-none snap-start">
            <TourCard tour={tour} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularTours;
