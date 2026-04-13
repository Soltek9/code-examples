'use client';
import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { isEqual } from 'lodash';
import { cleanParams } from '@/utils/object';
import { logError } from '@/lib/log';

const useFetchDataListTable = (
  props = {
    loadResource: null, // Data loading function (async thunk) (required)
    url: '',            // URL for request (optional)
    globalFilterKey: '',// Key for global filter (optional)
    filters: {},        // Additional filters (optional)
    customParams: {}    // Custom parameters (optional)
  },
  settings = { skip: false } // Flag to skip load
) => {
  const dispatch = useDispatch();
  const isInitialCall = useRef(true); // Exclude duplicates of requests
  const prevColumnFilters = useRef([]);

  const { skip } = useMemo(() => settings, [settings]);

  // States
  const [isLoading, setIsLoading] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [rowCount, setRowCount] = useState(0);
  const [globalFilter, setGlobalFilter] = useState('');
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0, //initial page index
    pageSize: 10 //default page size
  });

  const { url, loadResource, globalFilterKey, filters, customParams } = props;

  const loadData = useCallback(() => {
    if (!loadResource) {
      isInitialCall.current = true;
      return;
    }

    setIsLoading(true);

    const sortParam = (sorting.length > 0) ? sorting.map(item => (item.desc ? item.id : `-${item.id}`)).join(',') : undefined;
    
    const filterObject = columnFilters.reduce((acc, filter) => {
      if (filter.value !== undefined && filter.value !== '') {
        acc[`filter[${filter.id}]`] = filter.value?.toString() || '';
      }
      return acc;
    }, {});

    const params = cleanParams({
      'page[number]': pagination.pageIndex + 1,
      'page[size]': pagination.pageSize,
      ...(globalFilterKey && { [globalFilterKey]: globalFilter }),
      ...((Object.keys(filters || {})?.length > 0) && filters),
      ...filterObject,
      ...(sortParam && { sort: sortParam })
    });

    dispatch(loadResource({ url, params, ...customParams })).then(resp => {
      if (resp?.payload) {
        const { data = [], meta = {} } = resp.payload;

        setRowCount(meta?.page?.total ?? 0);
        setFilteredData(data ?? []);
      }
    }).catch(err => {
      logError('Error fetching data list table', err);
    }).finally(() => {
      setIsLoading(false);
      isInitialCall.current = true;
    });
  }, [pagination, globalFilter, sorting, columnFilters]);

  // Pagination handling
  useEffect(() => {
    if (!skip && !isLoading && isInitialCall.current) {
      isInitialCall.current = false;
      loadData();
    }
  }, [pagination, skip]);

  //Global filter/sorting handling
  useEffect(() => {
    setPagination(prev => ({ ...prev, pageIndex: 0 }));
  }, [globalFilter, sorting]);

  // Column filters handling
  useEffect(() => {
    if (!isEqual(prevColumnFilters.current, columnFilters)) {
      prevColumnFilters.current = columnFilters;
      setPagination(prev => ({ ...prev, pageIndex: 0 }));
    }
  }, [columnFilters]);

  return {
    loadData,
    isLoading,
    filteredData,
    setFilteredData,
    pagination,
    setPagination,
    globalFilter,
    setGlobalFilter,
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    rowCount
  };
}

export default useFetchDataListTable;
