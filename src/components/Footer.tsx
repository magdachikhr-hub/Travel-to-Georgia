import LocalizedLink from "./common/LocalizedLink";
import { useTranslation } from "react-i18next";
import useServices from "../hooks/useServices";

const SERVICES = [
  { key: "horseRiding", name: "Horse Riding in Borjomi" },
  { key: "paragliding", name: "Sunset Paragliding in Gudauri" },
  { key: "rafting", name: "Rafting on the Aragvi River" },
  { key: "boatRide", name: "Black Sea Boat Ride in Batumi" },
];

const PAGES = [
  { key: "home", to: "/" },
  { key: "aboutUs", to: "/about-us" },
  { key: "tourPackages", to: "/tour-packages" },
  { key: "contactUs", to: "/contact-us" },
];

function Footer() {
  const { t } = useTranslation();
  const { services } = useServices();

  return (
    <footer className="bg-[#333333] px-6 pt-10 text-white lg:px-7.5">
      <div className="mx-auto max-w-295">
        <div className="flex justify-center pb-6 lg:justify-start">
          <img
            src="/logo_georgia2.png"
            alt={t("footer.logoAlt")}
            className="h-25 w-auto"
          />
        </div>

        <div className="border-t border-white/10" />
        <div className="grid grid-cols-1 justify-items-center gap-10 py-8 text-center md:grid-cols-2 lg:flex lg:justify-center lg:gap-35.5 lg:text-left">
          <div>
            <h3 className="m-0 mb-5 text-[16px] font-bold tracking-[3px]">
              {t("footer.services")}
            </h3>
            <ul className="m-0 flex list-none flex-col items-center gap-4 p-0 lg:items-start">
              {SERVICES.map((item) => {
                const service = services.find(
                  (s) =>
                    s.name.trim().toLowerCase() === item.name.toLowerCase(),
                );
                const name = t(`footer.serviceNames.${item.key}`);

                return (
                  <li key={item.key} className="text-[14px] font-medium">
                    {service ? (
                      <LocalizedLink
                        to={`/services/${service.id}`}
                        className="text-white no-underline hover:text-[#f7900a]"
                      >
                        {name}
                      </LocalizedLink>
                    ) : (
                      name
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="m-0 mb-5 text-[16px] font-bold tracking-[3px]">
              {t("footer.pages")}
            </h3>
            <ul className="m-0 flex list-none flex-col items-center gap-4 p-0 lg:items-start">
              {PAGES.map((page) => (
                <li key={page.key}>
                  <LocalizedLink
                    to={page.to}
                    className="text-[14px] font-medium text-white no-underline hover:text-[#f7900a]"
                  >
                    {t(`nav.${page.key}`)}
                  </LocalizedLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="m-0 mb-5 text-[16px] font-bold tracking-[3px]">
              {t("footer.contacts")}
            </h3>
            <ul className="m-0 flex list-none flex-col items-start gap-4 p-0 text-[14px] font-medium lg:items-start">
              <li className="flex items-center justify-center gap-3 lg:justify-start">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="#f7900a"
                  className="flex-none"
                >
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
                {t("footer.address")}
              </li>
              <li className="flex items-center justify-center gap-3 lg:justify-start">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="#f7900a"
                  className="flex-none"
                >
                  <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z" />
                </svg>
                +995 555 123 123
              </li>
              <li className="flex items-center justify-center gap-3 lg:justify-start">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="#f7900a"
                  className="flex-none"
                >
                  <path d="M3 5h18a1 1 0 0 1 1 1v.5l-10 6.5L2 6.5V6a1 1 0 0 1 1-1zm-1 4.3 10 6.5 10-6.5V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
                </svg>
                info@georgiatours.com
              </li>
            </ul>
          </div>
          <div>
            <h3 className="m-0 mb-5 text-[16px] font-bold lg:text-center tracking-[3px]">
              {t("footer.socialMedia")}
            </h3>
            <div className="flex justify-center gap-4 lg:justify-start">
              <a
                href="https://x.com/"
                aria-label="X (Twitter)"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-8.5 w-8.5 place-items-center rounded-full bg-[#f7900a] text-[#333333]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22 5.9a8 8 0 0 1-2.4.7 4 4 0 0 0 1.8-2.3 8 8 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5 4 4 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4 4 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.2 8.2 0 0 1 2 18.4 11.6 11.6 0 0 0 8.3 20c7.5 0 11.7-6.3 11.7-11.7v-.5A8.300 8.300 0 0 0 22 5.900z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-8.5 w-8.5 place-items-center rounded-full bg-[#f7900a] text-[#333333]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.600-1.500h1.700V3.400A22 22 0 0 0 14.400 3.300c-2.400 0-4.100 1.500-4.100 4.200v2.300H7.500V13h2.800v8z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-8.5 w-8.5 place-items-center rounded-full bg-[#f7900a] text-[#333333]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.500"
                    cy="6.500"
                    r="0.500"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10" />
        <p className="m-0 py-6 text-center text-[12px]">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
