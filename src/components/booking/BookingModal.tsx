import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "../../i18n";
import type { DetailsItem } from "../../types/details";
import { toISODate } from "../../utils/dates";
import { supabase } from "../lib/supabaseClient";

interface BookingModalProps {
  item: DetailsItem;
  table: "tours" | "services";
  allowedWeekdays: number[];
  initialDate: Date | null;
  initialTime: string;
  onClose: () => void;
  onPurchase: () => void;
  initialTickets?: number;
}

function getAvailableDates(allowedWeekdays: number[]): Date[] {
  const dates: Date[] = [];
  const day = new Date();
  day.setHours(0, 0, 0, 0);

  for (let i = 0; i < 365; i++) {
    if (allowedWeekdays.includes(day.getDay())) dates.push(new Date(day));
    day.setDate(day.getDate() + 1);
  }

  return dates;
}

function formatDate(date: Date, lang: string): string {
  const text = date.toLocaleDateString(lang === "ka" ? "ka-GE" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return lang === "ka" ? text : text.toUpperCase();
}

function BookingModal({
  item,
  table,
  allowedWeekdays,
  initialDate,
  initialTime,
  onClose,
  onPurchase,
  initialTickets,
}: BookingModalProps) {
  const { t } = useTranslation();
  const lang = useLang();
  const [selectedDate, setSelectedDate] = useState(
    initialDate ? toISODate(initialDate) : "",
  );
  const [time, setTime] = useState(initialTime);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const maxTickets = item.max_people ?? 10;
  const [tickets, setTickets] = useState(
    Math.min(initialTickets ?? 1, maxTickets),
  );

  const dates = getAvailableDates(allowedWeekdays);
  const date = dates.find((d) => toISODate(d) === selectedDate);
  const currency = item.currency ?? "GEL";
  const total = (item.price ?? 0) * tickets;
  const canPurchase = Boolean(date && time && item.price !== null);

  useEffect(() => {
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  const handlePurchase = async () => {
    setSaving(true);
    setSaveError("");

    const { data, error } = await supabase
      .from("bookings")
      .insert({
        item_table: table,
        item_id: item.id,
        booking_date: selectedDate,
        booking_time: time,
        tickets,
      })
      .select()
      .single();

    setSaving(false);

    if (error) {
      setSaveError(error.message);
      return;
    }

    console.log("Booking saved:", data);
    onPurchase();
  };

  return (
    <div
      className="fixed inset-0 z-60 overflow-y-auto bg-black/60"
      onClick={onClose}
    >
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("booking.dialogLabel")}
          className="relative w-full max-w-215 rounded-2xl bg-white px-5 pb-6 pt-12 shadow-xl md:p-12"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            className="absolute right-5 top-3 cursor-pointer text-[26px] leading-none text-[#999999] hover:text-black"
          >
            &times;
          </button>

          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="flex w-full flex-col gap-5 md:max-w-100">
              <label className="block text-[15px] text-[#333333]">
                {t("booking.whenVisit")}
                <div className="relative mt-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#999999"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                  >
                    <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
                  </svg>

                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    disabled={dates.length === 0}
                    className="h-11 w-full cursor-pointer appearance-none rounded-md border border-[#e6e6e6] bg-white pl-9 pr-10 text-[13px] text-[#333333] focus:outline-2 focus:outline-[#FA8B02]"
                  >
                    <option value="">{t("booking.selectDate")}</option>
                    {dates.map((d) => (
                      <option key={toISODate(d)} value={toISODate(d)}>
                        {formatDate(d, lang)}
                      </option>
                    ))}
                  </select>

                  <svg
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#858585"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </label>

              <label className="block text-[15px] text-[#333333]">
                {t("booking.whichTime")}
                <div className="relative mt-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#999999"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                  >
                    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" />
                  </svg>

                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    disabled={!item.times || item.times.length === 0}
                    className="h-11 w-full cursor-pointer appearance-none rounded-md border border-[#e6e6e6] bg-white pl-9 pr-10 text-[13px] text-[#333333] focus:outline-2 focus:outline-[#FA8B02]"
                  >
                    <option value="">{t("booking.selectTime")}</option>
                    {item.times?.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>

                  <svg
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#858585"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </label>

              <label className="block text-[15px] text-[#333333]">
                {t("booking.howMany")}
                <div className="relative mt-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#999999"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                  >
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
                    <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.4c2.2.6 3.5 2.6 3.5 5.6" />
                  </svg>

                  <select
                    value={tickets}
                    onChange={(e) => setTickets(Number(e.target.value))}
                    className="h-11 w-full cursor-pointer appearance-none rounded-md border border-[#e6e6e6] bg-white pl-9 pr-10 text-[13px] text-[#333333] focus:outline-2 focus:outline-[#FA8B02]"
                  >
                    {Array.from({ length: maxTickets }, (_, i) => i + 1).map(
                      (n) => (
                        <option key={n} value={n}>
                          {t("booking.ticketOption", {
                            count: n,
                            price: (item.price ?? 0) * n,
                            currency,
                          })}
                        </option>
                      ),
                    )}
                  </select>

                  <svg
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#858585"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </label>
            </div>

            <div className="w-full rounded-2xl border border-[#e6e6e6] p-4 md:max-w-87">
              <h2 className="text-[15px] font-bold text-[#333333]">
                {t("booking.overview")}
              </h2>

              <div className="mt-6 flex gap-3 border-b border-[#eeeeee] pb-3">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="h-16 w-23 flex-none rounded-lg object-cover"
                  />
                ) : (
                  <div className="h-16 w-23 flex-none rounded-lg bg-[#e6e6e6]" />
                )}
                <div>
                  <h3 className="text-[15px] font-bold text-[#333333]">
                    {item.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#333333]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#FA8B02"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
                    </svg>
                    {date ? formatDate(date, lang) : t("booking.noDate")}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#333333]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#FA8B02"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" />
                    </svg>
                    {time || t("booking.noTime")}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-[#eeeeee] py-5 text-[12px]">
                <div className="flex items-center gap-2 text-[#666666]">
                  <span className="flex h-5.5 w-5.5 items-center justify-center rounded-full bg-[#eeeeee]">
                    {tickets}
                  </span>
                  <span>
                    {t("booking.personLine", {
                      count: tickets,
                      price: (item.price ?? 0).toFixed(2),
                      currency,
                    })}
                  </span>
                </div>
                <span className="text-[#333333]">
                  {total.toFixed(2)} {currency}
                </span>
              </div>

              <div className="flex justify-between py-4 text-[14px] font-bold">
                <span className="text-[#333333]">{t("booking.total")}</span>
                <span className="text-[#FA8B02]">
                  {total.toFixed(2)} {currency}
                </span>
              </div>

              {saveError && (
                <p className="mb-2 text-[12px] text-red-500">{saveError}</p>
              )}

              <button
                type="button"
                onClick={handlePurchase}
                disabled={!canPurchase || saving}
                className="h-9 w-full cursor-pointer rounded-[50px] bg-[#FA8B02] text-[13px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? t("booking.saving") : t("booking.purchase")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingModal;
