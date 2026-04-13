import { useEffect, useRef } from 'react';

// Hook to keep track of the previous value
const usePrevious = (value) => {
  // Ref to hold the previous value
  const ref = useRef();

  // Update the ref on every render with the latest value
  useEffect(() => {
    ref.current = value;
  }, [value]); // Runs every time `value` changes

  // Return the previous value (ref.current will be undefined on the first render)
  return ref.current;
};

export default usePrevious;
