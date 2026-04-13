import { useRef, useCallback, useEffect } from 'react';

interface IUseInfiniteScrollProps {
  skip?: boolean;
  isLoading: boolean;
  hasMore: boolean;
  loadMore: Callback;
  elementId?: string;
}

const useInfiniteScroll = ({
  skip,
  isLoading,
  hasMore,
  loadMore,
  elementId,
}: IUseInfiniteScrollProps) => {
  const observer = useRef<IntersectionObserver | null>(null);
  const prevIntersectionRatio = useRef<number>(0);
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  const lastElementRef = useCallback(
    (node: Element | null) => {
      if (skip || isLoading || !node) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver(
        (entries) => {
          const [entry] = entries;

          if (entry) {
            const isVisible = prevIntersectionRatio.current < 1 && entry.intersectionRatio === 1;

            if (!isLoading && entry.isIntersecting && isVisible && hasMore) {
              if (debounceTimeout.current) {
                clearTimeout(debounceTimeout.current);
              }

              debounceTimeout.current = setTimeout(() => {
                if (!isLoading && entry.isIntersecting) {
                  loadMore();
                }
              }, 200);
            }
            prevIntersectionRatio.current = entry.intersectionRatio;
          }
        },
        {
          root: elementId
            ? (document.getElementById(elementId) ?? null)
            : (node?.parentElement ?? null),
          rootMargin: '0px',
          threshold: 1,
        }
      );

      if (node) observer.current.observe(node);
    },
    [skip, isLoading, hasMore, loadMore]
  );

  useEffect(() => {
    return () => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
    };
  }, []);

  return lastElementRef;
};

export default useInfiniteScroll;
