import { Link, type LinkProps } from "react-router-dom";
import { useLang } from "../../i18n";

interface LocalizedLinkProps extends Omit<LinkProps, "to"> {
  to: string;
}

function LocalizedLink({ to, ...props }: LocalizedLinkProps) {
  const lang = useLang();

  return <Link to={`/${lang}${to === "/" ? "" : to}`} {...props} />;
}

export default LocalizedLink;
