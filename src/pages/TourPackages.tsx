import { useTranslation } from "react-i18next";
import useTours from "../hooks/useTours";
import useServices from "../hooks/useServices";
import TourCard from "../components/TourCard";
import ServiceCard from "../components/ServiceCard";
import Reviews from "../components/Reviews";
import TourCardSkeleton from "../components/loaders/TourCardSkeleton";
import ServiceCardSkeleton from "../components/loaders/ServiceCardSkeleton";

function TourPackages() {
  const { t } = useTranslation();
  const { tours, loading: toursLoading, error: toursError } = useTours();
  const {
    services,
    loading: servicesLoading,
    error: servicesError,
  } = useServices();

  return (
    <main className="mx-auto max-w-295 px-6 py-12 lg:px-5.5 lg:py-15">
      <section className="mt-22.5 lg:mt-27.5">
        <h2 className="m-0 mb-8 text-[22px] font-bold text-[#333333] lg:mb-10 lg:text-[28px]">
          {t("tourPackages.title")}
        </h2>
        {toursLoading ? (
          <div className="grid grid-cols-[repeat(auto-fit,270px)] justify-center gap-x-11 lg:gap-x-8 gap-y-10 min-[1172px]:grid-cols-[repeat(4,260px)]">
            <TourCardSkeleton />
            <TourCardSkeleton />
            <TourCardSkeleton />
            <TourCardSkeleton />
            <TourCardSkeleton />
            <TourCardSkeleton />
            <TourCardSkeleton />
            <TourCardSkeleton />
            <TourCardSkeleton />
          </div>
        ) : toursError ? (
          <p className="text-red-600">{t("tourPackages.toursError")}</p>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fit,270px)] justify-center gap-x-11 lg:gap-x-8 gap-y-10 min-[1172px]:grid-cols-[repeat(4,260px)]">
            {tours.map((tour) => (
              <TourCard
                key={tour.id}
                tour={tour}
                to={`/tour-packages/${tour.id}`}
                showReadMore
              />
            ))}
          </div>
        )}
      </section>
      <section className="mt-30 lg:mt-39 mb-30 lg:mb-39">
        <h2 className=" mb-8 text-[22px] font-bold text-[#333333] lg:mb-10 lg:text-[28px]">
          {t("tourPackages.services")}
        </h2>
        {servicesLoading ? (
          <div className=" grid max-w-275 grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            <ServiceCardSkeleton />
            <ServiceCardSkeleton />
            <ServiceCardSkeleton />
            <ServiceCardSkeleton />
          </div>
        ) : servicesError ? (
          <p className="text-red-600">{t("tourPackages.servicesError")}</p>
        ) : (
          <div className=" grid max-w-275 grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            {services.slice(0, 4).map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                to={`/services/${service.id}`}
                showReadMore
              />
            ))}
          </div>
        )}
      </section>
      <Reviews></Reviews>
    </main>
  );
}

export default TourPackages;
