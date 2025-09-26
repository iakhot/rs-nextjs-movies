import { Suspense } from 'react';
import Loader from '@/components/common/Loader';
import SearchResult from '@/components/search/SearchResult';
import type { ApiMovieDetails } from '@/types/movieTypes';
import dynamic from 'next/dynamic';
import { fetchDetails } from '../actions/fetchAction';

const MovieDetails = dynamic(() => import('@/components/details/MovieDetails'));

export interface SearchParamsType {
  details?: number;
  page?: number;
  query?: string;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: URLSearchParams;
}) {
  const params = await searchParams;
  const movieId = (params as SearchParamsType).details;
  let movie = null;
  if (movieId) {
    movie = await fetchDetails(+movieId);
  }

  return (
    <>
      <SearchResult>
        {movie ? (
          <Suspense fallback={<Loader />}>
            <MovieDetails details={movie as ApiMovieDetails} params={params} />
          </Suspense>
        ) : null}
      </SearchResult>
    </>
  );
}
