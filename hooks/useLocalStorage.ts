import { useEffect, useLayoutEffect, useState } from 'react';

type UseLocalStorageReturn = [string, (value: string) => void];

export function useLocalStorage(
    key: string,
    defaultValue = ''
): UseLocalStorageReturn {
    const [value, setValue] = useState(defaultValue);

    useLayoutEffect(() => {
        const saved = localStorage.getItem(key);
        if (saved) setValue(saved);
    }, [key]);

    useEffect(() => {
        localStorage.setItem(key, value.trim());
    }, [value, key]);

    return [value, setValue];
}

