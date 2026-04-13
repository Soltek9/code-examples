import { useEffect, useRef, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from 'store';
import { useLazySelector, useInfiniteScroll } from 'hooks';
import type { TLastElementRef } from 'components/common/Modal';
import { searchContacts } from 'modules/Contacts/slices/contacts';
import type { IQueryParams } from 'modules/Contacts/api/types';
import { CONTACTS_DEFAULT_QUERY_PARAMS } from 'modules/Contacts/constants/api';

const useFetchContactsBySearch = (setting: { skip: boolean } = { skip: false }) => {
  const dispatch = useDispatch<AppDispatch>();
  const isInitialCall = useRef<boolean>(true);
  const isSearchQuery = useRef<string>('');

  const searchQuery = useSelector(({ addPeopleToCall }: RootState) => addPeopleToCall.searchQuery);
  const { isLoading, search, users, page, total, error } = useLazySelector(({ contacts }: RootState) => {
    const { isLoading, search, users, page, total, error } = contacts.searchResult;
    return {
      isLoading,
      search,
      users,
      page,
      total,
      error,
    };
  });

  const [pagination, setPagination] = useState<IQueryParams>(CONTACTS_DEFAULT_QUERY_PARAMS);

  const hasMore = (total && users.length < total && Math.round(total / CONTACTS_DEFAULT_QUERY_PARAMS.limit) >= page);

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
    if (total && Math.ceil(total / CONTACTS_DEFAULT_QUERY_PARAMS.limit) < page) {
      setPagination((prev: IQueryParams) => ({ ...prev, page: 1 }));
    }
  }, [page]);

  // Showing contacts. Pagination
  useEffect(() => {
    if (!setting.skip && isInitialCall.current && pagination.page && !isLoading && !error) {
      if (!users.length || page !== pagination.page) {
        isInitialCall.current = false;
        dispatch(searchContacts(pagination));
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
        dispatch(searchContacts(updatePagination));
      } else {
        isInitialCall.current = true;
      }
    }
  }, [searchQuery, setting.skip, isLoading]);

  return {
    isContactsLoading: isLoading,
    contactsSearch: search,
    contactsUsers: users,
    contactsPage: page,
    contactsTotal: total,
    contactsError: error,
    lastElementContactsRef: lastElementRef,
  };
};

export default useFetchContactsBySearch;
