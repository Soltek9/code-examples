'use client'
// React Imports
import { useEffect, Fragment } from 'react';
// Next.js Imports
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/contexts/DictionaryContext';
import { usePermission } from '@/contexts/AbilityContext';
// Redux Imports
import { useDispatch } from 'react-redux';
import { loadWidgetCurses, deleteWidgetCurses } from '@/redux/reducers/widgetCurses';
// MUI Imports
import Card from '@mui/material/Card';
import TablePagination from '@mui/material/TablePagination';
import { getCoreRowModel, useReactTable, getPaginationRowModel } from '@tanstack/react-table';
// Hooks
import { useFetchDataListTable, useModalWindow, useWidgetCursesTableColumns } from '@/hooks';
// Components
import { TableFilters, TableButtons, TableRenderer } from '@/components/table';
import TablePaginationComponent from '@components/TablePaginationComponent';
import WidgetCursesDrawer from './WidgetCursesDrawer';
// Logs
import { logError } from '@/lib/log';

const LogoListTable = () => {
  const { canAccess, canEdit, canDelete, canCreate, isAdmin } = usePermission('widget-curses', [
    'access',
    'edit',
    'delete',
    'create'
  ]);

  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const {
    loadData,
    isLoading,
    filteredData,
    setFilteredData,
    pagination,
    setPagination,
    sorting,
    setSorting,
    globalFilter,
    setGlobalFilter,
    rowCount
  } = useFetchDataListTable({
    loadResource: loadWidgetCurses,
    globalFilterKey: 'filter[word]'
  });

  const { isModalOpen, handleOpenModal, handleCloseModal } = useModalWindow();

  const handleDeleteWord = async (row, setUserInput) => {
    if (!row?.original?.id && !setUserInput) return false;

    try {
      await dispatch(deleteWidgetCurses(row.original.id)).unwrap();
      setUserInput(true);
      //setPagination(prev => ({ ...prev, pageIndex: 0 }));
      loadData(); // When changing pagination we don't need to run loadData method from handleDeleteImport method. Because loadData method will be done automatically
    } catch (error) {
      logError('Error: Delete word', error);
      setUserInput(false);
    }
  };

  const {
    columns,
    defaultValues,
    setDefaultValues,
    resetDefaultValues
  } = useWidgetCursesTableColumns({
    filteredData,
    isAdmin,
    canEdit,
    canDelete,
    setPagination,
    handleOpenModal,
    handleDeleteWord
  });

  const handleOpen = () => {
    setDefaultValues({
      type: 'widget-curses',
      attributes: {
        word: ''
      }
    });
    handleOpenModal();
  };

  const handleClose = () => {
    resetDefaultValues();
    handleCloseModal();
  };

  const filtersArray = [
    {
      type: 'debouncedInput',
      placeholder: t('filter.SearchItem', { item: t('objectsAccusative.word') }),
      value: globalFilter ?? '',
      setValue: setGlobalFilter,
      classnames: 'max-sm:is-full min-w-[200px]'
    }
  ];

  const buttonsArray = [
    {
      id: 'add-word',
      label: { key: 'Add Item', vars: { item: t(`objectsAccusative.word`) } },
      onClick: handleOpen,
      color: 'error',
      active: canCreate
    }
  ];

  const table = useReactTable({
    data: filteredData,
    columns,
    rowCount,
    manualPagination: true,
    manualSorting: true,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      pagination,
      sorting
    },
    autoResetPageIndex: false, //turn off auto reset of pageIndex
    enableColumnFilters: false,
    onSortingChange: setSorting
  });

  const handlerPageChange = (_, page) => {
    setPagination(prev => ({
      ...prev,
      pageIndex: page,
    }));
  };

  useEffect(() => {
    if (!canAccess) {
      router.replace('/401-not-authorized')
    }
  }, []);

  return (
    <Fragment>
      <Card>
        <TableFilters setData={setFilteredData} tableData={filteredData} filtersArray={filtersArray} />
        <TableButtons buttonsArray={buttonsArray} />
        <TableRenderer table={table} isLoading={isLoading} />
        <TablePagination
          component={() => <TablePaginationComponent table={table} count={rowCount} />}
          count={rowCount}
          rowsPerPage={pagination.pageSize}
          page={pagination.pageIndex}
          onPageChange={handlerPageChange}
        />
      </Card>
      {isModalOpen && (
        <WidgetCursesDrawer
          open={isModalOpen}
          handleClose={handleClose}
          loadData={loadData}
          defaultValues={defaultValues}
        />
      )}
    </Fragment>
  );
}

export default LogoListTable;
