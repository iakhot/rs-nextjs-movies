import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

function About() {
  const t = useTranslations('About');
  return (
    <div className="flex flex-col w-full p-2 items-center">
      <h2>
        {t('welcome')} {''}
        <Link
          href="https://rs.school/courses/reactjs"
          rel="noopener noreferrer"
          target="_blank"
        >
          {t('RSSLink')}.
        </Link>
      </h2>
      <p>
        {t('by')}{' '}
        <Link
          href="https://github.com/iakhot"
          rel="noopener noreferrer"
          target="_blank"
        >
          iakhot
        </Link>
      </p>
    </div>
  );
}

export default About;
