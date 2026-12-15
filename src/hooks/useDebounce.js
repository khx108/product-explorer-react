import { useEffect, useState } from 'react';

/** Return a value only after it has stayed unchanged for the given delay. */
export default function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cancel the previous timer when the value changes or the component unmounts.
    return () => window.clearTimeout(timeoutId);
  }, [value, delay]);

  return debouncedValue;
}
