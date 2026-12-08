import { Navigate, useLocation } from "react-router-dom";
import { isLanguage, useLang } from "../../i18n";

function LangRedirect() {
  const lang = useLang();
  const { pathname, search, hash } = useLocation();
  const [firstPart] = pathname.split("/").filter(Boolean);

  if (isLanguage(firstPart)) return <Navigate to={`/${firstPart}`} replace />;

  const path = pathname === "/" ? "" : pathname;

  return <Navigate to={`/${lang}${path}${search}${hash}`} replace />;
}

export default LangRedirect;
