import { useRef, useEffect } from 'react';
import { logError } from '@/lib/log';

/**
 * Hook for handling the `beforeunload` event of the browser window.
 * Calls the passed callback when attempting to close the page/navigate.
 *
 * @param callback Event handler function, receives the `beforeunload` event object
 */
function useBeforeunload(callback) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      try {
        if (callbackRef.current) {
          callbackRef.current(event);
        }
      } catch (error) {
        logError('Error in beforeunload handler:', error);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);
}

export default useBeforeunload;
