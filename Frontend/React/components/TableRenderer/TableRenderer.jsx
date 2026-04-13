import React from 'react';
import { useTranslation } from '@/contexts/DictionaryContext';
import { TableDefaultHead, TableDefaultBody, TableDefaultBodyLoading } from '@/components/table';
import tableStyles from '@core/styles/table.module.css';

const TableRenderer = ({
  table,
  isLoading,
  tableColumnFiltersComponent,
  tableHeadComponent: TableHeadCustom,
  tableBodyLoadingComponent: TableBodyLoadingCustom,
  tableBodyComponent: TableBodyCustom
}) => {
  if (!table) return null;

  const { t } = useTranslation();

  const TableHead = () => (
    (!!TableHeadCustom) ? (
      typeof TableHeadCustom === 'function' ? (
        <TableHeadCustom table={table} tableColumnFiltersComponent={tableColumnFiltersComponent} />
      ) : (
        TableHeadCustom
      )
    ) : (
      <TableDefaultHead table={table} tableColumnFiltersComponent={tableColumnFiltersComponent} />
    )
  );

  const TableBodyLoading = () => (
    (!!TableBodyLoadingCustom) ? (
      typeof TableBodyLoadingCustom === 'function' ? (
        <TableBodyLoadingCustom table={table} />
      ) : (
        TableBodyLoadingCustom
      )
    ) : (
      <TableDefaultBodyLoading table={table} />
    )
  );

  const TableBody = () => (
    (!!TableBodyCustom) ? (
      typeof TableBodyCustom === 'function' ? (
        <TableBodyCustom table={table} />
      ) : (
        TableBodyCustom
      )
    ) : (
      <TableDefaultBody table={table} />
    )
  );

  return (
    <div className='overflow-x-auto'>
      <table className={tableStyles.table}>
        <thead>
          <TableHead />
        </thead>
        <tbody>
          {isLoading
            ? <TableBodyLoading />
            : <TableBody />
          }
        </tbody>
      </table>
    </div>
  );
};

export default TableRenderer;
