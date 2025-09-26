'use client';

import ErrorMessage from '@/components/common/ErrorMessage';
import Loader from '@/components/common/Loader';
import { useGetMoviesQuery } from '@/service/moviesApi';
import { useSearchParams } from 'next/navigation';
import CardList from './CardList';

function SearchResult() {
  const params = useSearchParams();
  const page = Number(params.get('page') || 1);
  const term = params.get('query') ?? '';
  //const movieId = params.get('details');

  const { currentData, error, isFetching } = useGetMoviesQuery(
    {
      searchTerm: term,
      pageNumber: page,
    },
    { refetchOnMountOrArgChange: 300 }
  );

  if (error) {
    return <ErrorMessage error={error} className="card min-vh70" />;
  }

  if (isFetching && !currentData) {
    return <Loader className="container center min-vh50" />;
  }

  return (
    <>
      <div data-testid="search-result" className="card container h-full">
        {currentData ? <CardList items={currentData} /> : null}
        {/* {movieId ? <div className="card sidebar">{children}</div> : null} */}
      </div>
    </>
  );
}

export default SearchResult;
