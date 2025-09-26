import React from 'react';
import { useAppDispatch } from '@/hooks';
import { selectMovie, unselectMovie } from '@/store/selectedSlice';
import { type Movie } from '@/types/movieTypes';
import cn from 'classnames';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import s from './search-result.module.css';

function Card({ movie, selected }: { movie: Movie; selected: boolean }) {
  const dispatch = useAppDispatch();
  const query = useSearchParams();

  const getDetailsURL = () => {
    const newQuery = new URLSearchParams(query);
    newQuery.set('details', String(movie.id));
    return newQuery.toString();
  };

  const handleSelect = (
    movie: Movie,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const checked = event.target.checked;
    if (dispatch) {
      if (checked) {
        dispatch(selectMovie(movie.id));
      } else {
        dispatch(unselectMovie(movie.id));
      }
    }
  };
  const cellStyle = cn(s.item, s.descr);
  const cellCenter = cn(s.item, s.descr, 'text-center');

  return (
    <>
      <div data-testid="card-selected" className={cellCenter}>
        <input
          type="checkbox"
          checked={selected}
          title="movie-selected"
          onChange={(e) => handleSelect(movie, e)}
        />
      </div>
      <div data-testid="card-name" className={cellCenter}>
        <Link href={{ search: getDetailsURL() }} className={s['movie-link']}>
          <span>{movie.name ? movie.name : '...'}</span>
        </Link>
      </div>
      <div data-testid="card-description" className={cellStyle}>
        {movie.description ? movie.description : '...'}
      </div>
    </>
  );
}

export default Card;
