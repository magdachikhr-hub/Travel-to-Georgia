import { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import UseDetails from "../hooks/UseDetails";
import Calendar from "../components/common/Calendar";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import BookingModal from "../components/booking/BookingModal";
import SuccessModal from "../components/booking/SuccessModal";
import Login from "../components/auth/Login";
import SignUp from "../components/auth/SignUp";
import { supabase } from "../components/lib/supabaseClient";
import DetailsLoading from "../components/loaders/DetailsLoading";
import { toWeekdayNumbers } from "../utils/dates";
import { localize, localizeList } from "../utils/localize";
import { useLang } from "../i18n/useLang";
import LocalizedLink from "../components/common/LocalizedLink";

function parseISODate(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}
const today = new Date();
today.setHours(0, 0, 0, 0);

interface DetailsProps {
  table: "tours" | "services";
}

function Details({ table }: DetailsProps) {
  const { t } = useTranslation();
  const lang = useLang();
  const [beforePrice, afterPrice] = t("tourCard.fromPrice").split("{price}");

  const { id } = useParams();
  const { item, loading, error } = UseDetails(table, id);
  const location = useLocation();
  const searched = location.state as {
    date: string | null;
    people: number | null;
  } | null;

  const [activeImage, setActiveImage] = useState(0);
  const [date, setDate] = useState<Date | null>(
    searched?.date ? parseISODate(searched.date) : null,
  );
  const [time, setTime] = useState("");
  const [authModal, setAuthModal] = useState<"login" | "signup" | null>(null);
  const [bookingUserId, setBookingUserId] = useState<string | null>(null);
  const [purchased, setPurchased] = useState(false);

  const formatDuration = (hours: number): string => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    const parts: string[] = [];
    if (h > 0)
      parts.push(`${h} ${t(h === 1 ? "details.hour" : "details.hours")}`);
    if (m > 0) parts.push(`${m} ${t("details.minutes")}`);
    return parts.join(" ");
  };

  const handleBuyNow = async () => {
    const { data } = await supabase.auth.getSession();

    if (data.session) {
      setBookingUserId(data.session.user.id);
    } else {
      setAuthModal("login");
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (loading) return <DetailsLoading></DetailsLoading>;
  if (error)
    return <p className="p-6 text-red-600">{t("details.loadError")}</p>;
  if (!item) {
    return (
      <main className="mx-auto max-w-295 px-6 py-12">
        <p>{t("details.notFound")}</p>
        <LocalizedLink to="/tour-packages" className="text-[#f7900a]">
          {t("details.backToPackages")}
        </LocalizedLink>
      </main>
    );
  }

  const name = localize(item, "name", lang);
  const description = localize(item, "description", lang);
  const priceUnit = localize(item, "price_unit", lang);
  const details = localize(item, "details", lang);
  const departureArea = localize(item, "departure_area", lang);
  const guideService = localize(item, "guide_service", lang);
  const entryFees = localize(item, "entry_fees", lang);
  const transportation = localize(item, "transportation", lang);

  const languages = localizeList(item, "languages", lang);

  const gallery = Array.from(
    new Set(
      [item.image_url, ...(item.images ?? [])].filter((url): url is string =>
        Boolean(url),
      ),
    ),
  ).slice(0, 4);

  const carouselImages = [...gallery, ...gallery];

  return (
    <main className="mx-auto max-w-295 px-6 py-8 lg:px-7.5 lg:py-10 lg:mt-30 mt-25">
      <LocalizedLink
        to="/tour-packages"
        className="inline-flex items-center gap-2 text-[14px] text-[#858585] no-underline hover:text-[#f7900a]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        {t("details.back")}
      </LocalizedLink>

      <div className="mt-8 flex flex-col gap-9 md:flex-row lg:gap-10 ">
        <div className="w-full max-w-full h-full md:w-108 md:max-w-108 md:flex-none lg:w-120">
          {gallery.length > 0 ? (
            <img
              src={gallery[activeImage]}
              alt={name}
              className="h-65 w-full rounded-2xl object-cover md:h-117.5 lg:h-118.75"
            />
          ) : (
            <div className="h-65 w-full rounded-2xl bg-[#e6e6e6] md:h-112.5 lg:h-125" />
          )}
          {gallery.length > 1 && (
            <div className="mt-3 flex gap-3">
              {gallery.map((url, index) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-17.5 flex-1 cursor-pointer overflow-hidden rounded-xl border-2 bg-transparent p-0 lg:h-25 ${
                    index === activeImage
                      ? "border-[#f7900a]"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1">
          <h1 className="m-0 text-[28px] font-extrabold leading-tight text-[#333333] lg:text-[36px]">
            {name}
          </h1>

          {item.price !== null && (
            <p className="mt-4 flex items-baseline text-[16px] text-[#333333]">
              <span className="whitespace-pre">{beforePrice}</span>
              <span className="text-[24px] font-bold text-[#f7900a]">
                {item.price} {item.currency}
              </span>
              <span className="whitespace-pre">{afterPrice}</span>
              {priceUnit && (
                <span className="ml-2 text-[13px] text-[#858585]">
                  {priceUnit}
                </span>
              )}
            </p>
          )}

          {description && (
            <p className="mt-3 text-[14px] leading-5.5 text-[#858585]">
              {description}
            </p>
          )}

          <p className="my-3 text-[13px] lg:text-[15px] font-semibold text-[#333333]">
            {t("details.selectDate")}
          </p>
          <div className="w-67.5 max-w-full rounded-xl border border-[#ececec] bg-white">
            <Calendar
              value={date}
              minDate={today}
              allowedWeekdays={toWeekdayNumbers(item.days)}
              onSelect={setDate}
            />
          </div>
          {toWeekdayNumbers(item.days).length === 0 && (
            <p className="m-0 mt-2 text-[12px] text-[#858585]">
              {t("details.datesTbd")}
            </p>
          )}
          <div className="flex flex-col">
            <p className=" mb-2 mt-4 text-[13px] font-semibold text-[#333333]">
              {t("details.time")}
            </p>
            <div className="relative w-67.5 max-w-full">
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                disabled={!item.times || item.times.length === 0}
                className="h-11 w-full appearance-none rounded-[10px] border border-[#ececec] bg-white px-4 pr-10 text-[13px] text-[#333333] focus:outline-2 focus:outline-[#FA8B02]"
              >
                <option value="">{t("details.selectTime")}</option>
                {item.times?.map((tm) => (
                  <option key={tm} value={tm}>
                    {tm}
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
            <button
              type="button"
              onClick={handleBuyNow}
              className="mt-4 h-11 w-67.5 max-w-full cursor-pointer rounded-[50px] border-0 bg-[#FA8B02] text-[15px] font-semibold text-white hover:brightness-110"
            >
              {t("details.buyNow")}
            </button>
          </div>
        </div>
      </div>
      <section className="mt-11 max-w-120 lg:mt-12.5">
        <h2 className="mb-4 text-[22px] font-bold text-[#333333]">
          {t("details.detailsTitle")}
        </h2>

        {details && (
          <p className="m-0 whitespace-pre-line text-[14px] leading-5.5 text-[#333333]">
            {details}
          </p>
        )}

        <ul className="m-0 mt-6 flex list-none flex-col gap-4 p-0">
          {item.max_people !== null && (
            <li className="flex items-center gap-3 text-[14px] text-[#333333]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f7900a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="flex-none"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
              </svg>
              <span>
                <strong>{t("details.groupSize")}:</strong>{" "}
                {t("details.upTo", { count: item.max_people })}
              </span>
            </li>
          )}

          {item.duration_hours !== null && (
            <li className="flex items-center gap-3 text-[14px] text-[#333333]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f7900a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="flex-none"
              >
                <path d="M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20" />
              </svg>
              <span>
                <strong>{t("details.duration")}:</strong>{" "}
                {formatDuration(item.duration_hours)}
              </span>
            </li>
          )}

          {departureArea && (
            <li className="flex items-center gap-3 text-[14px] text-[#333333]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f7900a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="flex-none"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
              </svg>
              <span>
                <strong>{t("details.departure")}:</strong> {departureArea}
              </span>
            </li>
          )}

          {guideService && (
            <li className="flex items-center gap-3 text-[14px] text-[#333333]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f7900a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="flex-none"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" />
              </svg>
              <span>
                <strong>{t("details.guide")}:</strong> {guideService}
              </span>
            </li>
          )}

          {languages.length > 0 && (
            <li className="flex items-center gap-3 text-[14px] text-[#333333]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f7900a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="flex-none"
              >
                <path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" />
              </svg>
              <span>
                <strong>{t("details.language")}:</strong> {languages.join(", ")}
              </span>
            </li>
          )}

          {entryFees && (
            <li className="flex items-center gap-3 text-[14px] text-[#333333]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f7900a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="flex-none"
              >
                <path d="M2 6h20v12H2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
              </svg>
              <span>
                <strong>{t("details.entryFees")}:</strong> {entryFees}
              </span>
            </li>
          )}

          {transportation && (
            <li className="flex items-center gap-3 text-[14px] text-[#333333]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f7900a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="flex-none"
              >
                <path d="M8 6v6M16 6v6M2 12h20M7 18h10M4 5c-1 1.6-1.5 5.200-1.500 8.500C2.500 16.200 3 18 3 18h18s.5-1.800.5-4.500c0-3.300-.5-6.900-1.500-8.500C19 3.500 17 3 12 3S5 3.500 4 5zM7 18v2M17 18v2" />
              </svg>
              <span>
                <strong>{t("details.transportation")}:</strong> {transportation}
              </span>
            </li>
          )}
        </ul>
      </section>
      <section>
        <Gallery images={carouselImages}></Gallery>
      </section>
      <section>
        <Reviews></Reviews>
      </section>

      {authModal === "login" && (
        <Login
          onClose={() => setAuthModal(null)}
          onSignUpClick={() => setAuthModal("signup")}
        />
      )}
      {authModal === "signup" && (
        <SignUp
          onClose={() => setAuthModal(null)}
          onLoginClick={() => setAuthModal("login")}
        />
      )}
      {bookingUserId && (
        <BookingModal
          key={item.id}
          item={item}
          table={table}
          allowedWeekdays={toWeekdayNumbers(item.days)}
          initialDate={date}
          initialTickets={searched?.people ?? 1}
          initialTime={time}
          onClose={() => setBookingUserId(null)}
          onPurchase={() => {
            setBookingUserId(null);
            setPurchased(true);
          }}
        />
      )}
      {purchased && <SuccessModal onClose={() => setPurchased(false)} />}
    </main>
  );
}

export default Details;
