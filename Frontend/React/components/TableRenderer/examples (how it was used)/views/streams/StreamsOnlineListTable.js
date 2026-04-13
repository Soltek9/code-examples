'use client';
// React Imports
import { useEffect, useMemo, useState } from 'react';
// Next.js Imports
import { useRouter } from 'next/navigation';
import { usePermission } from '@/contexts/AbilityContext';
// Redux Imports
import { useSelector } from 'react-redux';
import TablePagination from '@mui/material/TablePagination';
import { getCoreRowModel, useReactTable, getPaginationRowModel } from '@tanstack/react-table';
// Hooks Imports
import { useStreamsTableColumns } from '@/hooks/streams';
// Components Imports
import { TableRenderer } from '@/components/table';
import TablePaginationComponent from '@components/TablePaginationComponent';

const StreamsOnlineListTable = () => {
  const { canAccess, isAdmin } = usePermission('streams', [
    'access',
    'edit',
    'delete',
    'create'
  ]);

  const router = useRouter();

  const { user, operators } = useSelector(state => state.auth.userData);
  const { isLoading, items: data } = useSelector(state => state.streams.online);

  const systemID = useMemo(() => (user.attributes?.system_id || 0), [user]);
  const isOperator = useMemo(() => (operators && operators.length > 0), [operators]);
  const rowCount = useMemo(() => (data?.length || 0), [data]);

  // States
  const [pagination, setPagination] = useState({
    pageIndex: 0, //initial page index
    pageSize: 10 //default page size
  });

  const { columns } = useStreamsTableColumns({
    filteredData: data,
    isAdmin,
    isOperator,
    useColumnFilters: false
  });

  const table = useReactTable({
    data,
    columns,
    rowCount,
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: { pagination },
    autoResetPageIndex: false, //turn off auto reset of pageIndex
    enableColumnFilters: false,
    onPaginationChange: setPagination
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

  return (
    <div>
      <TableRenderer table={table} isLoading={isLoading} />
      <TablePagination
        component={() => <TablePaginationComponent table={table} count={rowCount} />}
        count={rowCount}
        rowsPerPage={pagination.pageSize}
        page={pagination.pageIndex}
        onPageChange={handlerPageChange}
      />
    </div>
  );
}

export default StreamsOnlineListTable;
