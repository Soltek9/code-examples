'use client'
// React Imports
import { useEffect, Fragment } from 'react';
// Next.js Imports
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/contexts/DictionaryContext';
import { usePermission } from '@/contexts/AbilityContext';
// Redux Imports
import { useDispatch, useSelector } from 'react-redux';
import { loadImports, deleteImport } from '@/redux/reducers/imports';
// MUI Imports
import Card from '@mui/material/Card';
import TablePagination from '@mui/material/TablePagination';
import { getCoreRowModel, useReactTable, getPaginationRowModel } from '@tanstack/react-table';
// Hooks Imports
import { useModalWindow, useImportsTableColumns, useFetchDataListTable, useTableExpandedRows } from '@/hooks';
// Components Imports
import { TableFilters, TableButtons, TableRenderer } from '@/components/table';
import TablePaginationComponent from '@components/TablePaginationComponent';
import EditImportDrawer from './EditImportDrawer';
// Logs
import { logError } from '@/lib/log';

const ImportListTable = () => {
  const { canAccess, canEdit, canDelete, canCreate, isAdmin } = usePermission('users', [
    'access',
    'edit',
    'delete',
    'create'
  ]);

  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { user } = useSelector(state => state.auth.userData);
  const systemID = user.attributes.system_id;

  const {
    loadData,
    isLoading,
    filteredData,
    setFilteredData,
    pagination,
    setPagination,
    sorting,
    setSorting,
    rowCount
  } = useFetchDataListTable({
    loadResource: loadImports
  });

  const { expandedRows, setExpandedRows, getExpandedRowModel } = useTableExpandedRows();

  const {
    isModalOpen,
    handleOpenModal,
    handleCloseModal,
    isEditModalOpen,
    handleOpenEditModal,
    handleCloseEditModal
  } = useModalWindow();

  const handleCloseEdit = () => {
    resetImportEdit();
    if (isModalOpen) {
      handleCloseModal();
    }
    if (isEditModalOpen) {
      handleCloseEditModal();
    }
  };

  const handleDeleteImport = async (row, setUserInput) => {
    if (!row?.original?.id && !setUserInput) return false;

    try {
      await dispatch(deleteImport(row.original.id)).unwrap();
      setUserInput(true);
      // setPagination(prev => ({ ...prev, pageIndex: 0 }));
      loadData(); // When changing pagination we don't need to run loadData method from handleDeleteImport method. Because loadData method will be done automatically
    } catch (error) {
      logError('Error: Delete import', error);
      setUserInput(false);
    }
  };

  const {
    columns,
    importData,
    isIncludeNewImport,
    resetImportEdit
  } = useImportsTableColumns({
    filteredData,
    isAdmin,
    canEdit,
    canDelete,
    handleOpenEditModal,
    handleDeleteImport
  });

  const filtersArray = [];

  const buttonsArray = [
    {
      id: 'add-import',
      label: { key: 'Add Item', vars: { item: t(`objectsAccusative.import`) } },
      onClick: handleOpenModal,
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
    manualExpanding: true, // If you are doing server-side expansion, you can enable manual row expansion by setting the manualExpanding option to true
    getSubRows: (row) => row.attributes.children, // return the children array as sub-rows
    //getRowCanExpand: (row) => true, // Add your logic to determine if a row can be expanded. True means all rows include expanded data
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    state: {
      pagination,
      sorting,
      expanded: expandedRows
    },
    autoResetPageIndex: false, //turn off auto reset of pageIndex
    enableColumnFilters: false,
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onExpandedChange: setExpandedRows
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
      {(isModalOpen || isEditModalOpen) && (
        <EditImportDrawer
          open={isModalOpen || isEditModalOpen}
          handleClose={handleCloseEdit}
          importData={isEditModalOpen ? importData : null}
          isIncludeNewImport={isIncludeNewImport}
          systemID={systemID}
          loadData={loadData}
        />
      )}
    </Fragment>
  );
}

export default ImportListTable;
