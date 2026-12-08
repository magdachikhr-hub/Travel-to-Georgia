import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LocalizedLink from "../common/LocalizedLink";
import { useLang } from "../../i18n";
import { supabase } from "../lib/supabaseClient";

interface UserMenuProps {
  avatarUrl?: string;
}

function UserMenu({ avatarUrl }: UserMenuProps) {
  const { t } = useTranslation();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = async () => {
    setOpen(false);
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Logout failed:", error.message);
      return;
    }

    navigate(`/${lang}`, { replace: true });
  };

  return (
    <div ref={menuRef} className="relative ml-2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={t("userMenu.account")}
        aria-expanded={open}
        className="w-10 h-10 lg:w-11.75 lg:h-11.75 rounded-full bg-white border border-[#DDDDDD] overflow-hidden cursor-pointer"
      >
        {avatarUrl ? (
          <img src={avatarUrl} alt="" className="w-full h-full object-cover" />
        ) : (
          <svg viewBox="0 0 40 40" fill="#7A9CC0" className="w-full h-full">
            <circle cx="20" cy="14" r="7" />
            <path d="M7 33c1-7 6-10 13-10s12 3 13 10c-3.500 3-8 4.500-13 4.500S10.500 36 7 33z" />
          </svg>
        )}
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-3 md:mt-8 w-40 bg-white rounded-lg shadow-lg overflow-hidden">
          <LocalizedLink
            to="/my-tickets"
            onClick={() => setOpen(false)}
            className="w-full h-9 px-4 flex items-center gap-2.5 text-[13px] font-normal text-[#333333] hover:bg-[#F5F5F5] cursor-pointer border-b border-[#EEEEEE]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="w-4 h-4"
            >
              <path d="M3 6h18v4a2 2 0 000 4v4H3v-4a2 2 0 000-4V6z" />
              <path d="M9 10h6M9 14h6" />
            </svg>
            {t("userMenu.myTickets")}
          </LocalizedLink>
          <LocalizedLink
            to="/profile"
            onClick={() => setOpen(false)}
            className="w-full h-9 px-4 flex items-center gap-2.5 text-[13px] font-normal text-[#333333] hover:bg-[#F5F5F5] cursor-pointer border-b border-[#EEEEEE]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="w-4 h-4"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c1-5 4-7 8-7s7 2 8 7" />
            </svg>
            {t("userMenu.profile")}
          </LocalizedLink>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full h-9 px-4 flex items-center gap-2.5 text-[13px] font-normal text-[#333333] hover:bg-[#F5F5F5] cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4" />
            </svg>
            {t("userMenu.logout")}
          </button>
        </div>
      )}
    </div>
  );
}

export default UserMenu;
