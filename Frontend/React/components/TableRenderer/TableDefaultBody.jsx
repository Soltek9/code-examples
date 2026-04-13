import { Fragment, useMemo } from 'react';
import { flexRender } from '@tanstack/react-table';
import classnames from 'classnames';
import { useTranslation } from '@/contexts/DictionaryContext';
import { useCheckThemeMode } from '@/hooks/common';

const TableDefaultBody = ({ table }) => {
  if (!table) return null;

  const { t } = useTranslation();
  const { palette, checkThemeMode } = useCheckThemeMode();

  const pageSize = table.getState().pagination.pageSize || 10;

  const rowsCount = useMemo(() => table.getFilteredRowModel()?.rows?.length || 0, [table]);
  const tableRows = useMemo(
    () => table.getRowModel().rows.slice(0, table.getState().pagination.pageSize),
    [table, pageSize]
  );

  const getCellTextClasses = (cell) => classnames({
    'bg-info': (cell.column?.getIsSorted() && !cell.column?.getIsFiltered()) || false,
    'bg-warning': cell.column?.getIsFiltered() || false,
    'text-black': (cell.column?.getIsSorted() || cell.column?.getIsFiltered()) || false
  });

  return (
    <Fragment>
      {rowsCount === 0 ? (
        <tr>
          <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
            {t('table.noData')}
          </td>
        </tr>
      ) : (
        tableRows.map((row, index) => (
          <Fragment key={`${index}-${row.id}`}>
            <tr
              key={row.id}
              className={classnames({
                selected: row.getIsSelected(),
                'bg-primary': row.getIsExpanded()
              })}
            >
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className={getCellTextClasses(cell)}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
            {row.getIsExpanded() &&
              row.subRows.map(subRow => (
                <tr
                  key={subRow.id}
                  style={{
                    backgroundColor: palette.grey[checkThemeMode('dark') ? 500 : 200]
                  }}
                >
                  {subRow.getVisibleCells().map(cell => (
                    <td key={cell.id} className={getCellTextClasses(cell)}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
          </Fragment>
        ))
      )}
    </Fragment>
  );
};

export default TableDefaultBody;
