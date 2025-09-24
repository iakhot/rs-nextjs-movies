import { faGithub } from "@fortawesome/free-brands-svg-icons/faGithub";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslations } from "next-intl";
import Image from "next/image";

function Footer() {
  const t = useTranslations("About");
  return (
    <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
      <a
        className="flex items-center gap-2 hover:underline hover:underline-offset-4"
        href="https://github.com/iakhot"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FontAwesomeIcon icon={faGithub} width="25px" />
        {t("by")} iakhot
      </a>
      &copy; 2025
      <a
        className="flex items-center gap-2 hover:underline hover:underline-offset-4"
        href="https://rs.school/courses/reactjs"
        target="_blank"
        rel="noopener noreferrer"
      >
        {t("for")} RS React Course
        <Image
          aria-hidden
          src="/logo-rs.svg"
          alt="Rolling Scopes icon"
          width={30}
          height={30}
        />
      </a>
    </footer>
  );
}

export default Footer;
