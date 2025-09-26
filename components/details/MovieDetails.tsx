import type { ApiMovieDetails } from '@/types/movieTypes';
import cn from 'classnames';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import s from './details.module.css';

function MovieDetails({
  details,
  params,
}: {
  details: ApiMovieDetails;
  params: URLSearchParams;
}) {
  const getBackURL = () => {
    const newQuery = new URLSearchParams(params);
    newQuery.delete('details');
    return newQuery.toString();
  };
  const t = useTranslations('MovieDetails');
  const detailStyle = cn('flex', 'flex-col', s.details);
  const timingStyle = cn('flex', 'flex-row', s.timings);

  return (
    <>
      <Link href={{ search: getBackURL() }} className={s.sticky}>
        &larr; {t('back')}
      </Link>
      {details ? (
        <div className={detailStyle} data-testid="movie-details">
          <div className={s['details-column']}>
            <div className="flex-row">
              <span className={s['movie-title']} title={t('title')}>
                {details.name ? details.name : details.alternativeName}
              </span>
              <span
                className={s['rating-border']}
                aria-label="rating"
                title={t('rating')}
              >
                {details.rating.kp ? details.rating.kp : details.rating.imdb}
              </span>
            </div>
            <div className="card flex flex-col center">
              <div className={s['poster-container']}>
                <Image
                  alt={t('posterImgAlt')}
                  src={
                    details.poster.previewUrl
                      ? details.poster.previewUrl
                      : details.poster.url
                  }
                  width={300}
                  height={400}
                />
              </div>
              <span>
                {details.genres.map((g: { name: string }) => g.name).join(', ')}
              </span>
              <div className={timingStyle}>
                <span title={t('releaseYear')}>{details.year}</span>
                <span title={t('runtime')}>{details.movieLength} min</span>
              </div>
            </div>

            <span>
              <p title={t('description')}>
                {details.description
                  ? details.description
                  : details.shortDescription}
              </p>
            </span>
          </div>
        </div>
      ) : null}
    </>
  );
}

export default MovieDetails;
