import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const companyHighlights = [
  { value: "20+", key: "experience" },
  { value: "100+", key: "customers" },
  { value: "15+", key: "services" },
  { value: "10+", key: "guides" },
];

function InfoSection() {
  const { t } = useTranslation();

  return (
    <>
      <section className="mt-30 mb-20 flex flex-col items-center justify-center gap-10 px-6 lg:mb-50 lg:flex-row lg:gap-30 lg:px-0">
        <div className="flex-none">
          <img
            src="/girlLookingAtPhone.png"
            alt={t("info.imageAlt")}
            className="h-98 w-68 object-contain lg:h-150 lg:w-100"
          />
        </div>

        <div className="flex flex-col items-center justify-start text-center lg:items-start lg:text-left">
          <p className="text-[14px] font-medium text-[#858585] lg:text-[16px]">
            {t("info.welcome")}
          </p>
          <h2 className="mb-5 mt-1.5 text-[22px] font-extrabold text-[#333333] lg:mb-8 lg:text-[26px]">
            {t("info.title")}
          </h2>

          <p className="w-full max-w-150 text-[15px] font-normal leading-7 text-[#333333] lg:text-[17px] lg:leading-8">
            {t("info.text")}
          </p>

          <div className="mt-8 flex justify-center gap-5 lg:justify-start lg:gap-12.5">
            {companyHighlights.map((stat) => (
              <div key={stat.key}>
                <p className="text-[22px] font-bold text-[#f7900a] lg:text-[32px]">
                  {stat.value}
                </p>
                <p className="text-[12px] leading-5 text-[#858585] lg:text-[16px] lg:leading-6.5">
                  {t(`info.stats.${stat.key}.line1`)}
                  <br />
                  {t(`info.stats.${stat.key}.line2`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center bg-linear-to-br from-[#fde0c5] via-[#fdc9a0] to-[#fcae7c] px-5 py-12 lg:h-112.5 lg:px-0 lg:py-0">
        <div className="flex w-full max-w-142.25 flex-col items-center justify-center rounded-3xl bg-white/30 p-6 lg:h-82.5 lg:w-142.25 lg:p-7.5">
          <h2 className="text-center text-[24px] font-extrabold text-[#333333] lg:text-[32px]">
            {t("info.offersTitle")}
          </h2>
          <p className="mt-5 w-full text-center text-[15px] font-normal leading-6 text-black lg:mt-6.5 lg:w-120.75 lg:text-[17px] lg:leading-6.5">
            {t("info.offersText")}
          </p>
          <Link
            to="/contact-us"
            className="mt-6 flex h-11.75 w-full max-w-53 cursor-pointer items-center justify-center rounded-[50px] bg-[#FA8B02] text-[18px] font-medium text-white lg:mt-6.5 lg:w-53 lg:text-[20px]"
          >
            {t("info.contactButton")}
          </Link>
        </div>
      </section>
    </>
  );
}

export default InfoSection;
