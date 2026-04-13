'use client';
// React Imports
import { useEffect, useState, useMemo, useRef, Fragment } from 'react';
// Next.js Imports
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/contexts/DictionaryContext';
import { usePermission } from '@/contexts/AbilityContext';
// Redux Imports
import { useSelector } from 'react-redux';
import { loadUserStreams } from '@/redux/reducers/streams';
// MUI Imports
import Card from '@mui/material/Card';
import TablePagination from '@mui/material/TablePagination';
import { getCoreRowModel, useReactTable, getPaginationRowModel } from '@tanstack/react-table';
// Hooks Imports
import { useFetchDataListTable, useTableExpandedRows, useInterval } from '@/hooks/common';
import { useStreamsTableColumns, useFetchStreamsOnline } from '@/hooks/streams';
// Components Imports
import { TableFilters, TableButtons, TableRenderer } from '@/components/table';
import TablePaginationComponent from '@components/TablePaginationComponent';
import StreamsOnlineListTable from './StreamsOnlineListTable';
// Style Imports
import './styles.css';

const StreamsListTable = () => {
  const { canAccess, canCreate, isAdmin } = usePermission('streams', [
    'access',
    'edit',
    'delete',
    'create'
  ]);

  const router = useRouter();
  const { t } = useTranslation();

  const { user, operators } = useSelector(state => state.auth.userData);

  const systemID = useMemo(() => (user.attributes?.system_id || 0), [user]);
  const isOperator = useMemo(() => (operators && operators.length > 0), [operators]);

  const [showOnlineList, setShowOnlineList] = useState(false);
  const [reloadOnlineTrigger, setReloadOnlineTrigger] = useState(0);

  const onlineFetchedRef = useRef(false);

  const {
    loadData: loadOnlineStreams,
    isLoading: isOnlineLoading,
    items: isOnline
  } = useFetchStreamsOnline({
    skip: true,
    reload: reloadOnlineTrigger
  });

  const {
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
  } = useFetchDataListTable({
    loadResource: loadUserStreams,
    globalFilterKey: 'filter[keyword]'
  }, {
    skip: (Number(systemID) > 0 === false)
  });

  const { expandedRows, setExpandedRows, getExpandedRowModel } = useTableExpandedRows();

  useInterval(() => {
    if (!isLoading && !isOnlineLoading) {
      setReloadOnlineTrigger(prev => prev + 1);
    }
  }, 60000);

  const { columns } = useStreamsTableColumns({
    filteredData,
    isAdmin,
    isOperator,
    showOnlineList
  });

  const filtersArray = [
    {
      type: 'debouncedInput',
      placeholder: t('filter.Enter a keyword'),
      value: globalFilter ?? '',
      setValue: setGlobalFilter,
      classnames: 'max-sm:is-full min-w-[200px]'
    }
  ];

  const buttonLiveSsession = {
    id: 'add-stream',
    LabelComponent: () => (
      <Fragment>
        <div className='signal-ani-b'>
          <div className='signal-ani-m'>
            <div className='signal-ani-s' />
          </div>
        </div>
        {t('button.Live session')}
        <div className='signal-ani-b rotate'>
          <div className='signal-ani-m'>
            <div className='signal-ani-s' />
          </div>
        </div>
      </Fragment>
    ),
    onClick: (e) => {
      if (isOperator) {
        e?.preventDefault?.();
        setShowOnlineList(true);
      } else {
        const [stream] = isOnline ?? [];
        const { parent_id: parentID, session } = stream?.attributes ?? {};

        if (session) {
          const url = `/stream/${parentID ? 'view/' : ''}${session}`;
          router.replace(url);
        }
      }
    },
    color: 'success',
    active: canAccess,
    className: 'streamIsLiveBtn'
  };

  const buttonBackToArchive = {
    id: 'back-to-archive',
    label: 'Back to archive',
    onClick: (e) => {
      e?.preventDefault?.();
      setShowOnlineList(false);
    },
    color: 'warning',
    active: canAccess
  };

  const buttonAddStream = {
    id: 'add-stream',
    //label: { key: 'Add Item', vars: { item: t(`objectsAccusative.stream`) } },
    label: t(`streams.New Stream`),
    onClick: (e) => {
      e?.preventDefault?.();
      router.replace('/stream/add-new');
    },
    color: 'error',
    active: canCreate,
    disabled: isLoading
  };

  const buttonsArray = useMemo(() => {
    const buttons = [];

    if (!isOnlineLoading && isOnline && isOnline.length > 0 && !showOnlineList) {
      buttons.push(buttonLiveSsession);
    }

    if (showOnlineList) {
      buttons.push(buttonBackToArchive);
    }

    buttons.push(buttonAddStream);

    return buttons;
  }, [isLoading, isOnline, showOnlineList]);

  const table = useReactTable({
    data: filteredData,
    columns,
    rowCount,
    manualPagination: true,
    manualSorting: true, //use pre-sorted row model instead of sorted row model
    manualFiltering: true,
    manualExpanding: true, // If you are doing server-side expansion, you can enable manual row expansion by setting the manualExpanding option to true
    getSubRows: (row) => row.attributes.re_broascasts, // return the children array as sub-rows
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    state: {
      pagination,
      sorting,
      columnFilters,
      expanded: expandedRows
    },
    autoResetPageIndex: false, //turn off auto reset of pageIndex
    onPaginationChange: setPagination,
    onExpandedChange: setExpandedRows,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters
  });

  const handlerPageChange = (_, page) => {
    setPagination(prev => ({
      ...prev,
      pageIndex: page,
    }));
  };

  useEffect(() => {
    if (!canAccess) {
      router.replace('/401-not-authorized');
    }
  }, []);

  useEffect(() => {
    if (Number(systemID) !== 1) {
      router.replace('/main-page');
    }
  }, [systemID]);

  useEffect(() => {
    if (filteredData && !isLoading && !isOnlineLoading && !onlineFetchedRef.current) {
      onlineFetchedRef.current = true;
      loadOnlineStreams();
    }
  }, [filteredData]);

  return (
    <Card>
      <TableFilters setData={setFilteredData} tableData={filteredData} filtersArray={filtersArray} />
      <TableButtons buttonsArray={buttonsArray} />

      {showOnlineList ? (
        <StreamsOnlineListTable />
      ) : (
        <Fragment>
          <TableRenderer table={table} isLoading={isLoading} />
          <TablePagination
            component={() => <TablePaginationComponent table={table} count={rowCount} />}
            count={rowCount}
            rowsPerPage={pagination.pageSize}
            page={pagination.pageIndex}
            onPageChange={handlerPageChange}
          />
        </Fragment>
      )}
    </Card>
  );
};

export default StreamsListTable;
