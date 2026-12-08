import { useState } from "react";
import { useTranslation } from "react-i18next";

const questionIds = [1, 2, 3, 4, 5, 6];

function FAQ() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-linear-to-br from-[#fde0c5] via-[#fdc9a0] to-[#fcae7c] px-5  lg:py-20 h-117.5 lg:h-125 flex flex-col justify-center mt-17.5">
      <h2 className="mb-8 text-center text-[24px] font-extrabold text-[#333333] lg:text-[32px]">
        {t("faq.title")}
      </h2>
      <div className="mx-auto h-75 w-full max-w-175 overflow-y-auto rounded-3xl bg-white/30 p-4 [scrollbar-color:#f7900a_transparent] scrollbar-thin lg:h-115 lg:p-6">
        {questionIds.map((id, index) => (
          <div key={id} className="mb-3 rounded-2xl bg-white/60 last:mb-0">
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-5 py-4 text-left"
            >
              <span className="text-[16px] font-semibold text-[#333333] lg:text-[18px]">
                {t(`faq.items.${id}.question`)}
              </span>

              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`flex-none text-[#f7900a] transition-transform ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {openIndex === index && (
              <p className="m-0 px-5 pb-5 text-[14px] leading-6 text-[#555] lg:text-[16px]">
                {t(`faq.items.${id}.answer`)}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
