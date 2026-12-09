import { useNavigate, type NavigateOptions } from "react-router-dom";
import { useLang } from "../i18n/useLang";

export default function useLocalizedNavigate() {
  const navigate = useNavigate();
  const lang = useLang();

  return (to: string, options?: NavigateOptions) =>
    navigate(`/${lang}${to}`, options);
}
