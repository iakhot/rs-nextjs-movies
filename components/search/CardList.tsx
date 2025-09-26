import { memo } from 'react';
import { DownloadSelected } from '@/components/common/DownloadSelected';
import Pagination from '@/components/common/Pagination';
import { useAppSelector } from '@/hooks/useAppSelector';
import reloadIcon from '@/public/icons8-reload.png';
import { useGetMoviesQuery } from '@/service/moviesApi';
import { selectSearchTerm } from '@/store/searchSlice';
import { selectedReducer } from '@/store/selectedSlice';
import type { ApiResult, Movie } from '@/types/movieTypes';
import cn from 'classnames';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Card from './Card';
import s from './search-result.module.css';

const CardList = memo(function CardList({ items }: { items: ApiResult }) {
  const { docs, pages, page } = items;
  const searchTerm = useAppSelector(selectSearchTerm);
  const selectedIds = useAppSelector(selectedReducer);
  const { refetch } = useGetMoviesQuery({
    searchTerm: searchTerm,
    pageNumber: page,
  });
  const t = useTranslations('CardList');
  const gridStyle = cn('card', s['list-grid']);
  const rowStyle = cn(s['item'], 'text-center', 'font-semibold');

  return (
    <>
      {docs?.length > 0 ? (
        <div className="flex flex-col min-vw50">
          <div className={gridStyle}>
            <div className={rowStyle}> {''} </div>
            <div className={rowStyle}> {t('name')} </div>
            <div className={rowStyle}> {t('description')} </div>
            {docs.map((movie: Movie) => {
              return (
                <Card
                  key={movie.id}
                  movie={movie}
                  selected={selectedIds.includes(movie.id)}
                />
              );
            })}
          </div>
          <div className="card flex flex-row">
            <DownloadSelected hidden={selectedIds.length == 0} />
            {pages > 1 ? <Pagination pages={10} current={page} /> : null}
            <div className="grow">
              <button
                title={t('reload')}
                className={s.reload}
                onClick={refetch}
              >
                <Image alt={t('reloadIconAlt')} src={reloadIcon} />
                {t('reload')}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-center">{t('emptyList')}</p>
      )}
    </>
  );
});

export default CardList;
