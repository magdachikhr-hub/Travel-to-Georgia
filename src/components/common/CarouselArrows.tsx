import { useTranslation } from "react-i18next";

interface CarouselArrowsProps {
  onPrev: () => void;
  onNext: () => void;
  canGoBack: boolean;
  canGoForward: boolean;
}

function CarouselArrows({
  onPrev,
  onNext,
  canGoBack,
  canGoForward,
}: CarouselArrowsProps) {
  const { t } = useTranslation();

  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={onPrev}
        disabled={!canGoBack}
        aria-label={t("common.previous")}
        className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border-0 bg-[#f7900a] text-white disabled:cursor-not-allowed disabled:bg-[#e6e6e6] disabled:text-[#8a8a8a]"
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
          <path d="m15 6-6 6 6 6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={!canGoForward}
        aria-label={t("common.next")}
        className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border-0 bg-[#f7900a] text-white disabled:cursor-not-allowed disabled:bg-[#e6e6e6] disabled:text-[#8a8a8a]"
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
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}

export default CarouselArrows;
