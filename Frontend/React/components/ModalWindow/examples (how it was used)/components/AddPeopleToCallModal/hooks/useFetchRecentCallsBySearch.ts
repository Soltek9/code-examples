import { useEffect, useRef, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from 'store';
import { useLazySelector, useInfiniteScroll } from 'hooks';
import type { TLastElementRef, TModalListItem } from 'components/common/Modal';
import { getRecentCallsBySearch } from 'modules/Recent/slice';
import type { IQueryParams } from 'modules/Recent/api/types';
import { RECENT_DEFAULT_QUERY_PARAMS } from 'modules/Recent/constants/api';
import type { CallDetails, CallParticipant } from 'features/CurrentCall/types';
import { CommonUtils } from 'utils';

const mapParticipantsList = ({ user }: CallParticipant): TModalListItem => ({
  id: Number(user.id),
  name: CommonUtils.userFullName(user.firstName, user.lastName),
  img: user.photo || '',
});

const parseCallsParticipants = (recentCalls: CallDetails[], currentUserId: number): TModalListItem[] => {
  const participantsList: CallParticipant[] = recentCalls.reduce(
    (acc: CallParticipant[], call: CallDetails) => {
      if (call?.participants?.length > 0) {
        call.participants.forEach((p: CallParticipant) => {
          acc.push(p);
        });
      }

      return acc;
    },
    [],
  );

  const usersList: TModalListItem[] = (participantsList.length > 0)
    ? participantsList
      .filter(({ user }: CallParticipant) => user.id !== currentUserId)
      .map(mapParticipantsList)
    : [];

  return usersList;
};

const useFetchRecentCallsBySearch = (setting: { skip: boolean } = { skip: false }) => {
  const dispatch = useDispatch<AppDispatch>();
  const isInitialCall = useRef<boolean>(true);
  const isSearchQuery = useRef<string>('');

  const searchQuery = useSelector(({ addPeopleToCall }: RootState) => addPeopleToCall.searchQuery);
  const { isLoading, search, calls, users, page, total, error } = useLazySelector(({ recentCalls, auth }: RootState) => {
    const { isLoading, search, calls, page, total, error } = recentCalls.searchResult;
    const { userData } = auth;
    const currentUserId: number = userData?.result?.id || null;

    const users = (calls?.length > 0 && currentUserId) ? parseCallsParticipants(calls, currentUserId) : [];

    return {
      isLoading,
      search,
      calls,
      users,
      page,
      total,
      error,
    };
  });

  const [pagination, setPagination] = useState<IQueryParams>(RECENT_DEFAULT_QUERY_PARAMS);

  const hasMore = (total && calls.length < total && Math.round(total / RECENT_DEFAULT_QUERY_PARAMS.limit) >= page);

  // Load next page
  const loadMore = useCallback(() => {
    if (!setting.skip && !isLoading && hasMore) {
      setPagination((prev: IQueryParams) => ({
        ...prev,
        page: page + 1,
        search: searchQuery
      }));
      isInitialCall.current = true;
    }
  }, [setting.skip, isLoading, hasMore]);

  const lastElementRef: TLastElementRef = useInfiniteScroll({
    skip: setting.skip,
    isLoading,
    hasMore,
    loadMore
  });

  useEffect(() => {
    if (total && Math.ceil(total / RECENT_DEFAULT_QUERY_PARAMS.limit) < page) {
      setPagination((prev: IQueryParams) => ({ ...prev, page: 1 }));
    }
  }, [page]);

  // Showing recent. Pagination
  useEffect(() => {
    if (!setting.skip && isInitialCall.current && pagination.page && !isLoading && !error) {
      if (!calls.length || page !== pagination.page) {
        isInitialCall.current = false;
        dispatch(getRecentCallsBySearch(pagination));
      }
    }
  }, [pagination.page, setting.skip, isLoading]);

  // Start search
  useEffect(() => {
    if (!setting.skip && isSearchQuery.current !== searchQuery && !isLoading && !error) {
      const updatePagination: IQueryParams = {
        ...pagination,
        page: 1,
        search: searchQuery,
      }

      isInitialCall.current = false;
      isSearchQuery.current = searchQuery || '';
      setPagination(updatePagination);

      if (page === pagination.page) {
        dispatch(getRecentCallsBySearch(updatePagination));
      } else {
        isInitialCall.current = true;
      }
    }
  }, [searchQuery, setting.skip, isLoading]);

  return {
    isRecentLoading: isLoading,
    recentSearch: search,
    recentCalls: calls,
    recentUsers: users,
    recentPage: page,
    recentTotal: total,
    recentError: error,
    lastElementRecentRef: lastElementRef,
  };
};

export default useFetchRecentCallsBySearch;
