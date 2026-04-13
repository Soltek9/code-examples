import { useEffect, useRef } from 'react';

const useSetTimeout = (beginTimer, callback, delay) => {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!beginTimer || delay === null || delay === 0) return;

    const id = setTimeout(() => {
      if (savedCallback.current) {
        savedCallback.current();
      }
    }, delay);

    return () => clearInterval(id);
  }, [beginTimer, delay]);
};

export default useSetTimeout;
