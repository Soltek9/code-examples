import { useEffect, useRef, useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from 'store';
import { useLazySelector, useInfiniteScroll } from 'hooks';
import { getBlockedUsers, IQueryParams } from 'store/slices/blockedUsers';

const BLOCKED_DEFAULT_PAGE_LIMIT = 10;
const BLOCKED_DEFAULT_PAGE_NUMBER = 1;

const BLOCKED_DEFAULT_QUERY_PARAMS: IQueryParams = {
  limit: BLOCKED_DEFAULT_PAGE_LIMIT,
  page: BLOCKED_DEFAULT_PAGE_NUMBER,
}

interface IUseFetchBlockedSettings {
  skip?: boolean;
  reload?: number;
}

const useFetchBlocked = (settings: IUseFetchBlockedSettings = { skip: false }) => {
  const dispatch = useDispatch<AppDispatch>();
  const isInitialCall = useRef(true);

  const { isLoading, users, page, total, error } = useLazySelector(({ blockedUsers }) => {
    const { isLoading, users, page, total, error } = blockedUsers;
    return {
      isLoading,
      users,
      page,
      total,
      error,
    };
  });

  const [pagination, setPagination] = useState<IQueryParams>({
    ...BLOCKED_DEFAULT_QUERY_PARAMS,
    page
  });

  const hasMore = users.length < total && Math.round(total / BLOCKED_DEFAULT_QUERY_PARAMS.limit) >= page;

  // Load next page
  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      setPagination((prev: IQueryParams) => ({ ...prev, page: page + 1 }));
      isInitialCall.current = true;
    }
  }, [isLoading, hasMore]);

  const lastElementRef = useInfiniteScroll({ isLoading, hasMore, loadMore });

  useEffect(() => {
    if (total && Math.round(total / BLOCKED_DEFAULT_QUERY_PARAMS.limit) < page) {
      setPagination((prev) => ({ ...prev, page: 1 }));
    }
  }, [page]);

  // Showing blocked users. Pagination
  useEffect(() => {
    if (!settings.skip && isInitialCall.current && pagination.page && !isLoading && !error) {
      if (!users.length || page !== pagination.page) {
        isInitialCall.current = false;
        dispatch(getBlockedUsers(pagination));
      }
    }
  }, [pagination.page, settings.skip]);

  useEffect(() => {
    if (!settings.skip && (settings.reload && settings.reload > 0) && !isLoading && !error) {
      dispatch(getBlockedUsers({
        ...pagination,
        limit: pagination.limit*page
      })).then(() => {
        isInitialCall.current = true;
      });
    }
  }, [settings.reload]);

  return {
    isLoading,
    users,
    page,
    total,
    error,
    lastElementRef,
  };
}

export default useFetchBlocked;
