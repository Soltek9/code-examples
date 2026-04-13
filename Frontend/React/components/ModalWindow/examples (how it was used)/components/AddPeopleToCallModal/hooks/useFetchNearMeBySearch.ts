import { useEffect, useRef, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from 'store';
import { useLazySelector, useInfiniteScroll } from 'hooks';
import type { TLastElementRef } from 'components/common/Modal';
import { searchNearMe } from 'modules/NearYou/slices/nearme';
import type { IQueryParams } from 'modules/NearYou/api/types';
import { NEARYOU_DEFAULT_QUERY_PARAMS } from 'modules/NearYou/constants/api';
import useCheckGeolocation from 'features/AskGeolocation/hooks/useCheckGeolocation';

const useFetchNearMeBySearch = (setting: { skip: boolean; rid?: number } = { skip: false }) => {
  const dispatch = useDispatch<AppDispatch>();
  const isInitialCall = useRef<boolean>(true);
  const isSearchQuery = useRef<string>('');

  const searchQuery = useSelector(({ addPeopleToCall }: RootState) => addPeopleToCall.searchQuery);
  const { isLoading, search, users, page, total, error, geolocationParams } = useLazySelector(
    ({ nearme }: RootState) => {
      const { isLoading, search, users, page, total, error } = nearme.searchResult;
      const { geolocationParams } = nearme;
      return {
        isLoading,
        search,
        users,
        page,
        total,
        error,
        geolocationParams,
      };
    }
  );

  const [pagination, setPagination] = useState<IQueryParams>(NEARYOU_DEFAULT_QUERY_PARAMS);

  const { isGeolocationAllowed } = useCheckGeolocation();
  const hasMore =
    total && users.length < total && Math.round(total / NEARYOU_DEFAULT_QUERY_PARAMS.limit) >= page;

  // Load next page
  const loadMore = useCallback(() => {
    if (!setting.skip && !isLoading && hasMore) {
      isInitialCall.current = true;
      setPagination((prev: IQueryParams) => ({
        ...prev,
        page: page + 1,
        search: searchQuery,
      }));
    }
  }, [setting.skip, isLoading, hasMore]);

  const lastElementRef: TLastElementRef = useInfiniteScroll({
    skip: setting.skip,
    isLoading,
    hasMore,
    loadMore,
  });

  useEffect(() => {
    if (total && Math.ceil(total / NEARYOU_DEFAULT_QUERY_PARAMS.limit) < page) {
      setPagination((prev: IQueryParams) => ({ ...prev, page: 1 }));
    }
  }, [page]);

  // Showing near me. Pagination
  useEffect(() => {
    if (!setting.skip && isInitialCall.current && pagination.page && !isLoading && !error) {
      const coords = localStorage.getItem('letrify-position-coords');
      const geolocationParams = coords ? JSON.parse(coords) : coords;

      if ((!users.length || page !== pagination.page) && isGeolocationAllowed) {
        isInitialCall.current = false;
        dispatch(searchNearMe({ ...pagination, ...geolocationParams }));
      }
    }
  }, [pagination.page, setting.skip, isLoading, isGeolocationAllowed]);

  // Start search
  useEffect(() => {
    const coords = localStorage.getItem('letrify-position-coords');
    const geolocationParams = coords ? JSON.parse(coords) : coords;

    if (
      !setting.skip &&
      isSearchQuery.current !== searchQuery &&
      !isLoading &&
      !error &&
      geolocationParams
    ) {
      const updatePagination: IQueryParams = {
        ...pagination,
        page: 1,
        search: searchQuery,
      };

      isInitialCall.current = false;
      isSearchQuery.current = searchQuery || '';
      setPagination(updatePagination);

      if (page === pagination.page) {
        dispatch(searchNearMe({ ...updatePagination, ...geolocationParams }));
      } else {
        isInitialCall.current = true;
      }
    }
  }, [searchQuery, setting.skip, isLoading]);

  return {
    isNearMeLoading: isLoading,
    nearMeSearch: search,
    nearMeUsers: users,
    nearMePage: page,
    nearMeTotal: total,
    nearMeError: error,
    lastElementNearMeRef: lastElementRef,
  };
};

export default useFetchNearMeBySearch;
