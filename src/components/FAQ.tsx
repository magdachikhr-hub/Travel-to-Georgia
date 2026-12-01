import { useState } from "react";

const Questions = [
  {
    question: "How do I book a tour?",
    answer:
      "Pick a tour, the number of people and a date in the search bar, then contact us to confirm your booking. We will reply as soon as possible.",
  },
  {
    question: "Can I cancel or change my booking?",
    answer:
      "Yes. You can change the date or cancel up to 48 hours before the tour starts. Contact us and we will help you.",
  },
  {
    question: "What should I bring with me?",
    answer:
      "Comfortable shoes, water, sun protection and a light jacket. For mountain tours, bring warm clothes, because the weather changes quickly.",
  },
  {
    question: "Are the tours private or shared?",
    answer:
      "Both are possible. Most tours run as small groups, and you can ask us for a private tour for your family or friends.",
  },
  {
    question: "What happens if the weather is bad?",
    answer:
      "If the weather makes the tour unsafe, we will offer you another date or a full refund.",
  },
  {
    question: "Is transport included?",
    answer:
      "It depends on the tour. The tour page shows what is included, and we can arrange a driver or a transfer for you if you need one.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-linear-to-br from-[#fde0c5] via-[#fdc9a0] to-[#fcae7c] px-5  lg:py-20 h-117.5 lg:h-125 flex flex-col justify-center mt-17.5">
      <h2 className="mb-8 text-center text-[24px] font-extrabold text-[#333333] lg:text-[32px]">
        Frequently Asked Questions
      </h2>
      <div className="mx-auto h-75 w-full max-w-175 overflow-y-auto rounded-3xl bg-white/30 p-4 [scrollbar-color:#f7900a_transparent] scrollbar-thin lg:h-115 lg:p-6">
        {Questions.map((item, index) => (
          <div
            key={item.question}
            className="mb-3 rounded-2xl bg-white/60 last:mb-0"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-5 py-4 text-left"
            >
              <span className="text-[16px] font-semibold text-[#333333] lg:text-[18px]">
                {item.question}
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
                {item.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
