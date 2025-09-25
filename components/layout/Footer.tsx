import { Link } from "@/i18n/navigation";
import { faGithub } from "@fortawesome/free-brands-svg-icons/faGithub";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslations } from "next-intl";
import Image from "next/image";

function Footer() {
  const t = useTranslations("About");
  const linkStyle = "flex items-center gap-2 text-[var(--foreground)]";
  return (
    <footer className="row-start-3 flex gap-[10px] flex-wrap items-center justify-center">
      <FontAwesomeIcon icon={faGithub} width="25px" />
      <Link
        className={linkStyle}
        href="https://github.com/iakhot"
        target="_blank"
        rel="noopener noreferrer"
      >
        {t("by")} iakhot
      </Link>
      &copy; 2025
      <Link
        className={linkStyle}
        href="https://rs.school/courses/reactjs"
        target="_blank"
        rel="noopener noreferrer"
      >
        {t("for")} RS React Course
      </Link>
      <Image
        aria-hidden
        src="/logo-rs.svg"
        alt="Rolling Scopes icon"
        width={30}
        height={30}
      />
    </footer>
  );
}

export default Footer;
