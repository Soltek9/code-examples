import { useEffect, useRef, useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import type { AppDispatch, RootState } from 'store';
import { useLazySelector, useInfiniteScroll } from 'hooks';
import type { TLastElementRef } from 'components/common/Modal';
import { getCompaniesSearch } from '../slices/companies';
import { COMPANIES_DEFAULT_QUERY_PARAMS } from '../constants/api';
import type { TCompaniesQueryParams } from '../api/types';

interface IUseFetchSettings {
  skip?: boolean;
  reload?: number;
}

const useFetchCompaniesBySearch = (
  searchQuery: string = '',
  settings: IUseFetchSettings = { skip: false }
) => {
  const dispatch = useDispatch<AppDispatch>();
  const isInitialCall = useRef(true);
  const isSearchQuery = useRef<string>('');

  const queryLimit = 15;

  const { isLoading, allCompanies, page, total, error } = useLazySelector(({ companies }: RootState) => {
    const { isLoading, allCompanies, page, total, error } = companies.searchResult;
    return {
      isLoading,
      allCompanies,
      page,
      total,
      error,
    };
  });

  const [pagination, setPagination] = useState<TCompaniesQueryParams>({
    ...COMPANIES_DEFAULT_QUERY_PARAMS,
    limit: queryLimit,
  });

  const hasMore = (total && allCompanies.length < total && Math.round(total / queryLimit) >= page);

  // Load next page
  const loadMore = useCallback(() => {
    if (!settings.skip && !isLoading && hasMore) {
      setPagination((prev: TCompaniesQueryParams) => ({
        ...prev,
        page: page + 1,
        filter: searchQuery ? `&filter[name][contains]=${searchQuery}` : '',
      }));
      isInitialCall.current = true;
    }
  }, [settings.skip, isLoading, hasMore]);

  const lastElementRef: TLastElementRef = useInfiniteScroll({
    skip: settings.skip,
    isLoading,
    hasMore,
    loadMore
  });

  // Showing companies. Pagination
  useEffect(() => {
    if (!settings.skip && isInitialCall.current && pagination.page && !isLoading && !error) {
      if (!allCompanies.length || page !== pagination.page) {
        isInitialCall.current = false;
        dispatch(getCompaniesSearch(pagination));
      }
    }
  }, [pagination.page, settings.skip]);

  useEffect(() => {
    if (!settings.skip && (settings.reload && settings.reload > 0) && !isLoading && !error) {
      dispatch(getCompaniesSearch({ ...pagination, page: 1 })).then(() => {
        isInitialCall.current = true;
      });
    }
  }, [settings.reload]);

  // Start search
  useEffect(() => {
    if (!settings.skip && isSearchQuery.current !== searchQuery && !isLoading && !error) {
      const updatePagination: TCompaniesQueryParams = {
        ...pagination,
        page: 1,
        filter: searchQuery ? `&filter[name][contains]=${searchQuery}` : '',
      }

      isInitialCall.current = false;
      isSearchQuery.current = searchQuery || '';
      setPagination(updatePagination);

      dispatch(getCompaniesSearch(updatePagination));
    }
  }, [searchQuery, settings.skip, isLoading]);

  return {
    isLoading,
    allCompanies,
    page,
    total,
    error,
    lastElementRef,
  };
}

export default useFetchCompaniesBySearch;
