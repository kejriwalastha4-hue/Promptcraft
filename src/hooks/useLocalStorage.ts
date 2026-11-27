import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const readValue = useCallback((): T => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        setStoredValue((prev) => {
          const nextValue = value instanceof Function ? value(prev) : value;
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(key, JSON.stringify(nextValue));
            window.dispatchEvent(new CustomEvent('promptcraft-storage', { detail: { key } }));
          }
          return nextValue;
        });
      } catch {
        // Ignore quota or storage errors in restricted environments
      }
    },
    [key]
  );

  useEffect(() => {
    const handleStorageChange = (event: Event) => {
      if (event instanceof StorageEvent && event.key === key) {
        setStoredValue(readValue());
      } else if (event instanceof CustomEvent && event.detail?.key === key) {
        setStoredValue(readValue());
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('promptcraft-storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('promptcraft-storage', handleStorageChange);
    };
  }, [key, readValue]);

  return [storedValue, setValue] as const;
}
