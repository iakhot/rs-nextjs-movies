'use client';

import React, { useRef } from 'react';
import { Provider } from 'react-redux';
import { LS_KEYS } from '@/constants/localStorageConst';
import { useLocalStorage } from '@/hooks';
import { type AppStore, setupStore } from '@/store/store';

function ReduxProvider({ children }: { children: React.ReactNode }) {
  const [term] = useLocalStorage(LS_KEYS.term);
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = setupStore({ search: { value: term } });
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}

export default ReduxProvider;
