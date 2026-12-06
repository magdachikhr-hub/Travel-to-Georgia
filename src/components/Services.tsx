import UseServices from "../hooks/useServices";
import ServiceCard from "./ServiceCard";
import ServicesLoading from "./loaders/ServiceLoading";
function Services() {
  const { services, error, loading } = UseServices();

  if (loading) return <ServicesLoading></ServicesLoading>;
  if (error)
    return <p className="p-6 text-red-600">Could not load services.</p>;

  return (
    <section className="mx-auto md:mt-30 mt-20 max-w-295 px-5 lg:px-10 ">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:h-88.75 xl:grid-cols-4 xl:gap-6">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            to={`/services/${service.id}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Services;
