'use client';

import { useTranslations } from 'next-intl';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('GlobalError');

  return (
    <div className="max-w-md text-center mt-8 p-2">
      <h2>
        {t('title')}
        {'...'}
      </h2>
      <button className="link-button" onClick={() => reset()}>
        {t('retry')}
      </button>
    </div>
  );
}
