import { Fragment } from 'react';
import { flexRender } from '@tanstack/react-table';
import classnames from 'classnames';
import { TableDefaultColumnFilters } from '@/components/table';

const TableDefaultHead = ({ table, tableColumnFiltersComponent: TableColumnFiltersCustom }) => {
  if (!table) return null;

  const TableColumnFilters = ({ column }) => (
    (!!TableColumnFiltersCustom) ? (
      typeof TableColumnFiltersCustom === 'function' ? (
        <TableColumnFiltersCustom table={table} column={column} />
      ) : (
        TableColumnFiltersCustom
      )
    ) : (
      <TableDefaultColumnFilters table={table} column={column} />
    )
  );

  return (
    <Fragment>
      {table.getHeaderGroups().map(headerGroup => (
        <tr key={headerGroup.id}>
          {headerGroup.headers.map(header => (
            <th
              key={header.id}
              colSpan={header.colSpan}
              className={classnames({
                'bg-info': (header.column?.getIsSorted() && !header.column?.getIsFiltered()) || false,
                'bg-warning': header.column?.getIsFiltered() || false,
                'text-black': (header.column?.getIsSorted() || header.column?.getIsFiltered()) || false
              })}
            >
              {header.isPlaceholder ? null : (
                <Fragment>
                  {header.column.getCanFilter() ?
                    <TableColumnFilters column={header.column} /> : null
                  }
                  <div
                    className={classnames({
                      'cursor-pointer select-none': header.column.getCanSort(),
                      'flex items-center': header.column.getIsSorted()
                    })}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {{
                      asc: <i className='text-xl tabler-chevron-up' />,
                      desc: <i className='text-xl tabler-chevron-down' />
                    }[header.column.getIsSorted()] ?? null}
                  </div>
                </Fragment>
              )}
            </th>
          ))}
        </tr>
      ))}
    </Fragment>
  );
};

export default TableDefaultHead;
