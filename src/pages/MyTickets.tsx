import { useEffect, useState } from "react";
import { supabase } from "../components/lib/supabaseClient";
import type { Booking } from "../types/booking";
import PopularTours from "../components/PopularTours";
import TicketsLoading from "../components/loaders/TicketsLoading";
import { useTranslation } from "react-i18next";

function formatDate(value: string): string {
  return new Date(`${value}T00:00:00`)
    .toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    })
    .toUpperCase();
}

function formatTime(value: string): string {
  return /^\d{2}:\d{2}:\d{2}$/.test(value) ? value.slice(0, 5) : value;
}

function hasEnded(date: string, time: string): boolean {
  let start = new Date(`${date}T${time}+04:00`);
  if (Number.isNaN(start.getTime())) start = new Date(`${date}T23:59:59+04:00`);
  return start.getTime() < Date.now();
}

function MyTickets() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { t } = useTranslation();

  useEffect(() => {
    const loadBookings = async () => {
      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) setError(error.message);
      else setBookings(data as Booking[]);
      setLoading(false);
    };

    loadBookings();
  }, []);

  return (
    <main className="mx-auto mt-25 min-h-screen max-w-295 px-6 py-8 lg:mt-30 lg:px-7.5 lg:py-10">
      <h1 className="text-[24px] font-extrabold text-[#333333]">
        {t("myTickets.title")}
      </h1>

      {loading && <TicketsLoading />}
      {error && (
        <p className="mt-6 text-[14px] text-red-600">{t("myTickets.error")}</p>
      )}
      {!loading && !error && bookings.length === 0 && (
        <div className="mb-25 mt-10 flex flex-col items-center text-center lg:mb-35">
          <img src="/no-tickets.png" alt="Travellers with a suitcase" />
        </div>
      )}

      {bookings.length > 0 && (
        <div className="mt-7 rounded-2xl border border-[#eeeeee] px-3 mb-25 lg:mb-35">
          <div className="hidden grid-cols-[2fr_1fr_0.7fr_0.7fr] gap-4 border-b border-[#eeeeee] px-2 py-5 text-[14px] text-[#858585] md:grid">
            <span> {t("myTickets.tourName")}</span>
            <span className="md:ml-2">
              {" "}
              <span className="md:ml-2"> {t("myTickets.paymentMethod")}</span>
            </span>
            <span>{t("myTickets.price")}</span>
            <span>{t("myTickets.status")}</span>
          </div>

          {bookings.map((booking) => {
            const ended = hasEnded(booking.booking_date, booking.booking_time);

            return (
              <div
                key={booking.id}
                className="grid grid-cols-1 gap-3 border-b border-[#eeeeee] py-3 text-[13px] text-[#333333] last:border-b-0 md:grid-cols-[2fr_1fr_0.7fr_0.7fr] md:items-center md:gap-4"
              >
                <div className="flex gap-3.5">
                  {booking.image_url ? (
                    <img
                      src={booking.image_url}
                      alt={booking.item_name}
                      className="h-19 w-28 flex-none rounded-lg object-cover"
                    />
                  ) : (
                    <div className="h-19 w-28 flex-none rounded-lg bg-[#e6e6e6]" />
                  )}
                  <div>
                    <h2 className="text-[16px] font-bold">
                      {booking.item_name}
                    </h2>
                    <p className="mt-2 flex items-center gap-2">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FA8B02"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        className="h-4 w-4"
                      >
                        <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
                      </svg>
                      {formatDate(booking.booking_date)}
                    </p>
                    <p className="mt-1.5 flex items-center gap-2">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FA8B02"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        className="h-4 w-4"
                      >
                        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" />
                      </svg>
                      {formatTime(booking.booking_time)}
                    </p>
                  </div>
                </div>

                <p className="flex items-center gap-2 md:ml-2">
                  <span className="text-[#858585] md:hidden">
                    {t("myTickets.payment")}
                  </span>
                  {!booking.payment_method && (
                    <svg
                      width="40"
                      height="30"
                      viewBox="0 0 40 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.5"
                        y="0.5"
                        width="39"
                        height="29"
                        rx="3.5"
                        fill="white"
                        stroke="#B2BCCA"
                      />
                      <path
                        d="M12.6478 19.8228H10.2245L8.40741 12.2404C8.32116 11.8916 8.13803 11.5833 7.86865 11.438C7.19639 11.0727 6.4556 10.7821 5.64746 10.6355V10.3436H9.55109C10.0898 10.3436 10.4939 10.7821 10.5613 11.2914L11.5041 16.7608L13.9261 10.3436H16.282L12.6478 19.8228ZM17.629 19.8228H15.3404L17.2249 10.3436H19.5134L17.629 19.8228ZM22.4742 12.9696C22.5415 12.4591 22.9456 12.1672 23.417 12.1672C24.1578 12.0939 24.9648 12.2405 25.6382 12.6044L26.0423 10.5635C25.3688 10.2716 24.628 10.125 23.9558 10.125C21.7346 10.125 20.1183 11.438 20.1183 13.2603C20.1183 14.6466 21.2632 15.3745 22.0713 15.813C22.9456 16.2503 23.2823 16.5422 23.215 16.9794C23.215 17.6353 22.5415 17.9272 21.8693 17.9272C21.0611 17.9272 20.253 17.7086 19.5134 17.3434L19.1093 19.3856C19.9175 19.7495 20.7918 19.8961 21.5999 19.8961C24.0905 19.9681 25.6382 18.6564 25.6382 16.6875C25.6382 14.2081 22.4742 14.0628 22.4742 12.9696ZM33.6474 19.8228L31.8303 10.3436H29.8784C29.4744 10.3436 29.0703 10.6355 28.9356 11.0727L25.5707 19.8228H27.9266L28.3969 18.4377H31.2915L31.5609 19.8228H33.6474ZM30.2153 12.8962L30.8876 16.4688H29.0031L30.2153 12.8962Z"
                        fillRule="evenodd"
                        clipRule="evenodd"
                        fill="#28356A"
                      />
                    </svg>
                  )}
                  <span className="text-[15px]">
                    {booking.payment_method ?? t("myTickets.creditCard")}
                  </span>
                </p>

                <p>
                  <span className="text-[#858585] md:hidden">
                    {t("myTickets.price")}
                  </span>
                  {Number(booking.total).toFixed(2)} {booking.currency}
                </p>

                <p className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={ended ? "#52C41A" : "#FA8B02"}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
                    <path
                      d={ended ? "M8 15l3 3 5-5" : "M8 15h8M13 12l3 3-3 3"}
                    />
                  </svg>
                  {ended ? t("myTickets.ended") : t("myTickets.upcoming")}
                </p>
              </div>
            );
          })}
        </div>
      )}

      <PopularTours></PopularTours>
    </main>
  );
}

export default MyTickets;
