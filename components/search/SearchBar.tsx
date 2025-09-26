'use client';

import { type ChangeEvent, type FocusEvent, useEffect, useState } from 'react';
import { LS_KEYS } from '@/constants/localStorageConst';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { setSearchTerm } from '@/store/searchSlice';
import { unselectAll } from '@/store/selectedSlice';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import s from './search-bar.module.css';

const getQueryString = (value: string, page: string): URLSearchParams => {
  const newQuery = new URLSearchParams();
  newQuery.set('query', value);
  newQuery.set('page', page);
  return newQuery;
};

function SearchBar() {
  const [term, saveTerm] = useLocalStorage(LS_KEYS.term);

  const [inputVal, setInputVal] = useState(term);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const t = useTranslations('Search');

  useEffect(() => {
    console.log(`=== ${term} == ${inputVal}`);
    const page = params.get('page') || '1';
    const newQuery = getQueryString(term, page);
    router.push(`${pathname}?${newQuery.toString()}`);
  }, []);

  const handleSearchClick = (value: string): void => {
    if (value) {
      const term = value !== '' ? value.trim() : '';
      saveTerm(term);
      dispatch(setSearchTerm(term));
      dispatch(unselectAll());
      const newQuery = getQueryString(term, '1');
      router.push(`?${newQuery.toString()}`);
    }
  };

  return (
    <div className="flex p-2 justify-center items-center w-full">
      <input
        id="searchTerm"
        data-testid="search-input"
        className={s['search-input']}
        value={inputVal}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setInputVal(e.currentTarget.value)
        }
        onBlur={(e: FocusEvent<HTMLInputElement>) =>
          setInputVal(e.currentTarget?.value.trim())
        }
      />
      <button
        id="searchButton"
        data-testid="search-button"
        onClick={() => handleSearchClick(inputVal)}
        aria-label={t('button')}
        title={t('button')}
        className={s['search-button']}
      >
        {t('button')}
      </button>
    </div>
  );
}

export default SearchBar;
