import { useEffect, useRef, useState } from "react";
import CarouselArrows from "./common/CarouselArrows";
import { useTranslation } from "react-i18next";

interface GalleryProps {
  images: string[];
}

function Gallery({ images }: GalleryProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const slides: string[][] = [];
  for (let i = 0; i < images.length; i += 4) {
    slides.push(images.slice(i, i + 4));
  }

  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  const scrollRow = (direction: "left" | "right") => {
    const row = rowRef.current;
    if (!row) return;
    row.scrollBy({
      left: direction === "left" ? -row.clientWidth : row.clientWidth,
      behavior: "smooth",
    });
  };

  const updateArrows = () => {
    const row = rowRef.current;
    if (!row) return;
    setCanGoBack(row.scrollLeft > 0);
    setCanGoForward(row.scrollLeft + row.clientWidth < row.scrollWidth - 1);
  };

  useEffect(() => {
    updateArrows();
  }, [images]);

  if (images.length === 0) return null;

  return (
    <section className="mt-14 lg:mt-21.5">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="m-0 text-[22px] font-bold text-[#333333]">
          {t("gallery.title")}
        </h2>
        {images.length > 1 && (
          <div className={slides.length > 1 ? "" : "md:hidden"}>
            <CarouselArrows
              onPrev={() => scrollRow("left")}
              onNext={() => scrollRow("right")}
              canGoBack={canGoBack}
              canGoForward={canGoForward}
            />
          </div>
        )}
      </div>

      <div
        ref={rowRef}
        onScroll={updateArrows}
        className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto md:gap-0 scrollbar-none"
      >
        {slides.map((slide, index) =>
          slide.length === 4 ? (
            <div
              key={index}
              className="contents md:mr-2.5 md:grid md:h-55 md:w-full md:flex-none md:snap-start md:grid-cols-[2fr_1fr_1fr] md:grid-rows-2 md:gap-2.5 lg:h-69"
            >
              <img
                src={slide[0]}
                alt=""
                className="h-65 w-full flex-none snap-start rounded-xl object-cover md:col-start-1 md:row-span-2 md:row-start-1 md:h-full"
              />
              <img
                src={slide[1]}
                alt=""
                className="h-65 w-full flex-none snap-start rounded-xl object-cover md:col-start-2 md:row-start-1 md:h-full md:min-h-0"
              />
              <img
                src={slide[2]}
                alt=""
                className="h-65 w-full flex-none snap-start rounded-xl object-cover md:col-start-2 md:row-start-2 md:h-full md:min-h-0"
              />
              <img
                src={slide[3]}
                alt=""
                className="h-65 w-full flex-none snap-start rounded-xl object-cover md:col-start-3 md:row-span-2 md:row-start-1 md:h-full"
              />
            </div>
          ) : (
            <div
              key={index}
              className="contents md:flex md:h-55 md:w-full md:flex-none md:snap-start md:gap-2.5 lg:h-69"
            >
              {slide.map((url) => (
                <img
                  key={url}
                  src={url}
                  alt=""
                  className="h-65 w-full flex-none snap-start rounded-xl object-cover md:h-full md:min-w-0 md:flex-1 md:snap-align-none"
                />
              ))}
            </div>
          ),
        )}
      </div>
    </section>
  );
}

export default Gallery;
