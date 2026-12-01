import UseServices from "../hooks/useServices";
import type { Service } from "../types/services";

interface ServiceCardProps {
  service: Service;
}

function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="w-full ">
      {service.image_url ? (
        <img
          src={service.image_url}
          alt={service.name}
          className="h-55 w-full rounded-2xl object-cover"
        />
      ) : (
        <div className="h-55 w-full rounded-2xl bg-[#e6e6e6]" />
      )}

      <h3 className="mt-5  h-7.5 text-[18px]  font-bold leading-6 text-[#333333] w-66">
        {service.name}
      </h3>

      <p className=" h-18.75 md:text-[15px] text-[14px] mt-1.5 leading-6.5 text-[#333333] ">
        {service.description}
      </p>
    </div>
  );
}

function Services() {
  const { services, error, loading } = UseServices();

  if (loading) return <p className="p-6">Loading services…</p>;
  if (error)
    return <p className="p-6 text-red-600">Could not load services.</p>;

  return (
    <section className="mx-auto md:mt-30 mt-20 max-w-295 px-5 lg:px-10 ">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:h-88.75 xl:grid-cols-4 xl:gap-6">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}

export default Services;
