import { useRef, useState } from "react";
import useTours from "../hooks/useTours";
import CarouselArrows from "./common/CarouselArrows";
import TourCard from "./TourCard";
import PopularToursLoading from "./loaders/PopularToursLoading";
import { useTranslation } from "react-i18next";

function PopularTours() {
  const { tours, loading, error } = useTours();
  const rowRef = useRef<HTMLDivElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);
  const { t } = useTranslation();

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

  if (loading) return <PopularToursLoading></PopularToursLoading>;
  if (error)
    return <p className="p-6 text-red-600">{t("popular.loadError")}</p>;

  return (
    <section className="mx-auto max-w-295 my-20 lg:mt-27.5 md:mt-20 px-7.5">
      <div className="flex items-center justify-between mb-15">
        <h2 className="md:text-[28px] text-[22px] font-bold text-[#333333]">
          {t("popular.title")}
        </h2>

        <CarouselArrows
          onPrev={() => scrollRow("left")}
          onNext={() => scrollRow("right")}
          canGoBack={canGoBack}
          canGoForward={canGoForward}
        />
      </div>

      <div
        ref={rowRef}
        onScroll={updateArrows}
        className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {tours.map((tour) => (
          <div key={tour.id} className="flex-none snap-start">
            <TourCard tour={tour} to={`/tour-packages/${tour.id}`} />{" "}
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularTours;
