'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('GlobalError');
  useEffect(() => {
    console.error(`An error has been caught: ${error}`);
  }, [error]);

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
