import { useRef, useState } from "react";
import CarouselArrows from "./common/CarouselArrows";

const reviews = [
  {
    id: 1,
    name: "Anamaria Gomez",
    image: "/customer1.jpg",
    text: "The Kakheti wine tour was the best day of our trip. Our guide knew every family cellar and the food was incredible. We already want to come back for the next harvest season.",
  },
  {
    id: 2,
    name: "David Chen",
    image: "/customer2.jpg",
    text: "Everything was perfectly organized. The driver was on time, the car was comfortable, and the views in Kazbegi were unforgettable. Highly recommended for families.",
  },
  {
    id: 3,
    name: "Sarah Miller",
    image: "/customer3.jpg",
    text: "I booked a last-minute rafting trip and they arranged everything within an hour. Friendly team, great price, and I felt safe the whole time. Thank you!",
  },
  {
    id: 4,
    name: "Lily Smith",
    image: "/customer4.jpg",
    text: "A wonderful walking tour of the old town. Our guide told stories that you will never find in a guidebook. We learned so much and laughed even more.",
  },
];

function Reviews() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);

  const scrollRow = (direction: "left" | "right") => {
    const row = rowRef.current;
    if (!row) return;
    const card = row.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : 300;
    row.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const updateArrows = () => {
    const row = rowRef.current;
    if (!row) return;
    setCanGoBack(row.scrollLeft > 0);
    setCanGoForward(row.scrollLeft + row.clientWidth < row.scrollWidth - 1);
  };

  return (
    <section className="mx-auto md:my-32 my-25 max-w-295 px-7.5">
      <div className="mb-12 flex items-center justify-between">
        <h2 className="text-[22px] font-bold text-[#333333] md:text-[28px]">
          Happy Customers Says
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
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review) => (
          <div
            key={review.id}
            className="relative flex h-54.25 w-70 flex-none snap-start flex-col items-center rounded-[20px] border border-[#ececec] bg-white px-6 pt-4 md:h-75 md:w-137.5 lg:px-12 lg:pt-6"
          >
            <img
              src={review.image}
              alt={review.name}
              className="h-10.75 w-10.75 rounded-full object-cover lg:h-16 lg:w-16"
            />
            <p className="m-0 mt-2 text-[13px] text-[#333333] lg:mt-3 lg:text-[16px]">
              {review.name}
            </p>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="absolute left-3 top-15.5 text-[#fde3c8] lg:left-5 lg:top-22.5 lg:h-8 lg:w-8"
            >
              <path d="M9.5 6C6.5 6 4 8.5 4 11.5V18h6.5v-6.5h-3c0-1.7 1.3-3 3-3V6zm9 0c-3 0-5.5 2.5-5.5 5.5V18H19v-6.5h-3c0-1.7 1.3-3 3-3V6z" />
            </svg>

            <p className="m-0 mt-4  h-20 text-[13px] leading-4 text-[#333333] lg:mt-6 lg:h-31.25 lg:text-[16px] lg:leading-6.25">
              {review.text}
            </p>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="absolute bottom-3 right-3 rotate-180 text-[#fde3c8] lg:bottom-5 lg:right-5 lg:h-8 lg:w-8"
            >
              <path d="M9.5 6C6.5 6 4 8.5 4 11.5V18h6.5v-6.5h-3c0-1.7 1.3-3 3-3V6zm9 0c-3 0-5.5 2.5-5.5 5.5V18H19v-6.5h-3c0-1.7 1.3-3 3-3V6z" />
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
