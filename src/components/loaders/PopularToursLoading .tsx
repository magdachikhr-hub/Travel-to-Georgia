import TourCardSkeleton from "./TourCardSkeleton";

function PopularToursLoading() {
  return (
    <section className="mx-auto max-w-295 my-20 lg:mt-27.5 md:mt-20 px-7.5">
      <div className="mb-15 h-10.5 w-72 max-w-full animate-pulse rounded bg-[#E2E8F0]" />

      <div className="mt-6 flex gap-6 overflow-hidden pb-4">
        <TourCardSkeleton />
        <TourCardSkeleton />
        <TourCardSkeleton />
        <TourCardSkeleton />
      </div>
    </section>
  );
}

export default PopularToursLoading;
