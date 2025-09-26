'use client';

import { ReactNode } from 'react';
import ErrorMessage from '@/components/common/ErrorMessage';
import Loader from '@/components/common/Loader';
import { useGetMoviesQuery } from '@/service/moviesApi';
import cn from 'classnames';
import { useSearchParams } from 'next/navigation';
import CardList from './CardList';
import s from './search-result.module.css';

function SearchResult({ children }: { children: ReactNode }) {
  const params = useSearchParams();
  const page = Number(params.get('page') || 1);
  const term = params.get('query') ?? '';

  const { currentData, error, isFetching } = useGetMoviesQuery(
    {
      searchTerm: term,
      pageNumber: page,
    },
    { refetchOnMountOrArgChange: 300 }
  );

  if (error) {
    return <ErrorMessage error={error} className="card min-h-3/4" />;
  }

  if (isFetching && !currentData) {
    return <Loader className="container center min-h-1/2" />;
  }
  const sidebarStyle = cn('card', s.sidebar);
  return (
    <>
      <div data-testid="search-result" className="card container h-full">
        {currentData ? <CardList items={currentData} /> : null}
        {children ? <div className={sidebarStyle}>{children}</div> : null}
      </div>
    </>
  );
}

export default SearchResult;
