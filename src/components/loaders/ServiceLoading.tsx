import ServiceCardSkeleton from "./ServiceCardSkeleton";

function ServicesLoading() {
  return (
    <section className="mx-auto md:mt-30 mt-20 max-w-295 px-5 lg:px-10 ">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:h-88.75 xl:grid-cols-4 xl:gap-6">
        <ServiceCardSkeleton />
        <ServiceCardSkeleton />
        <ServiceCardSkeleton />
        <ServiceCardSkeleton />
      </div>
    </section>
  );
}

export default ServicesLoading;
