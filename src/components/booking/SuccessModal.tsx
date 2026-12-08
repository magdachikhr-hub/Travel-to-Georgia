import { useEffect } from "react";
import { useTranslation } from "react-i18next";

interface SuccessModalProps {
  onClose: () => void;
}

function SuccessModal({ onClose }: SuccessModalProps) {
  const { t } = useTranslation();

  useEffect(() => {
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
        className="w-full max-w-90 rounded-2xl bg-green-600 px-6 py-8 text-center text-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mx-auto h-14 w-14"
        >
          <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 12l3 3 5-6" />
        </svg>

        <h2 id="success-title" className="mt-4 text-[22px] font-bold">
          {t("success.title")}
        </h2>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 h-10 w-32 cursor-pointer rounded-[50px] bg-white text-[14px] font-semibold text-green-700"
        >
          {t("common.close")}
        </button>
      </div>
    </div>
  );
}

export default SuccessModal;
