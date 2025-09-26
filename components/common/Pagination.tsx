import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import s from './pagination.module.css';

function Pagination({
  pages = 10,
  current,
}: {
  pages: number;
  current: number;
}) {
  const searchParams = useSearchParams();
  const range = (start: number, stop: number, step: number): number[] =>
    Array.from(
      { length: Math.ceil((stop - start) / step) },
      (_, i) => start + i * step
    );

  const arr = range(1, pages + 1, 1);

  const getPageURL = (page: number) => {
    const newQuery = new URLSearchParams(searchParams);
    newQuery.set('page', String(page));
    newQuery.delete('details');
    return newQuery.toString();
  };

  return (
    <nav className="flex grow-2 justify-center self-center">
      <ul className={s.paging}>
        {[...arr].map((i) => {
          return (
            <li key={i} className="float-left">
              {i == current ? (
                <button className={s.selected}>
                  <Link href={{ search: getPageURL(i) }}>{i}</Link>
                </button>
              ) : (
                <button>
                  <Link href={{ search: getPageURL(i) }}>{i}</Link>
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Pagination;
