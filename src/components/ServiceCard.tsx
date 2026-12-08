import type { Service } from "../types/services";
import ReadMore from "./common/ReadMore";
import LocalizedLink from "./common/LocalizedLink";
import { useLang } from "../i18n/useLang";
import { localize } from "../utils/localize";

interface ServiceCardProps {
  service: Service;
  to?: string;
  showReadMore?: boolean;
}

function ServiceCard({ service, to, showReadMore = false }: ServiceCardProps) {
  const lang = useLang();
  const name = localize(service, "name", lang);
  const description = localize(service, "description", lang);

  return (
    <div className="w-full">
      {service.image_url ? (
        <img
          src={service.image_url}
          alt={name}
          className="h-55 w-full rounded-2xl object-cover"
        />
      ) : (
        <div className="h-55 w-full rounded-2xl bg-[#e6e6e6]" />
      )}
      <h3 className="mt-4 line-clamp-1 text-[16px] font-bold text-[#333333]">
        {to ? (
          <LocalizedLink
            to={to}
            className="text-inherit no-underline hover:text-[#f7900a]"
          >
            {name}
          </LocalizedLink>
        ) : (
          name
        )}
      </h3>
      <p className=" h-14 text-[14px] leading-6.5 text-[#333333] md:text-[16px] lg:h-18 lg:leading-5.25">
        {description}
      </p>
      {to && showReadMore && <ReadMore to={to} />}{" "}
    </div>
  );
}

export default ServiceCard;
