import type { Service } from "../types/services";
import ReadMore from "./common/ReadMore";

interface ServiceCardProps {
  service: Service;
  to?: string;
}

function ServiceCard({ service, to }: ServiceCardProps) {
  return (
    <div className="w-full">
      {service.image_url ? (
        <img
          src={service.image_url}
          alt={service.name}
          className="h-55 w-full rounded-2xl object-cover"
        />
      ) : (
        <div className="h-55 w-full rounded-2xl bg-[#e6e6e6]" />
      )}

      <h3 className="mt-5 h-7.5 w-66 text-[18px] font-bold leading-6 text-[#333333]">
        {service.name}
      </h3>
      <p className=" h-14 text-[14px] leading-6.5 text-[#333333] md:text-[16px] lg:h-18 lg:leading-5.25">
        {service.description}
      </p>

      {to && <ReadMore to={to} />}
    </div>
  );
}

export default ServiceCard;
