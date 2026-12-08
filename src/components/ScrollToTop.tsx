import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { isLanguage } from "../i18n";

function ScrollToTop() {
  const { pathname } = useLocation();

  const parts = pathname.split("/").filter(Boolean);
  if (isLanguage(parts[0])) parts.shift();
  const page = parts.join("/");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return null;
}

export default ScrollToTop;
