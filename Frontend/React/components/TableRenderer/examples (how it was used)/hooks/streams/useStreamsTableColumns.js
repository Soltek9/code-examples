import { useState, useMemo, useRef, useLayoutEffect } from 'react';
import classnames from 'classnames';
import { createColumnHelper } from '@tanstack/react-table';
import { useTheme } from '@mui/material/styles';
import { Chip, Box } from '@mui/material';
import Grid from '@mui/material/Grid2';
import moment from 'moment-timezone';
import config from '@/configs/globalConfig';
import { useTranslation } from '@/contexts/DictionaryContext';

const LongTextColumn = ({ children, cellTextClasses }) => {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [showLink, setShowLink] = useState(false);

  useLayoutEffect(() => {
    if (ref.current && ref.current.clientHeight < ref.current.scrollHeight) {
      setShowLink(true);
    }
  }, [ref]);

  const textClass = `long-text-column ${((open) ? ' open' : '')}`;

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={(!showLink) ? 12 : 8} className="m-0 p-0">
          <span className={textClass} ref={ref}>
            <span color='text.primary' className={cellTextClasses}>
              {children}
            </span>
          </span>
        </Grid>
        {showLink && (
          <Grid size={4} className="m-0 p-0 d-flex justify-content-center align-items-center">
            <span onClick={() => setOpen(!open)} style={{ cursor: 'pointer' }}>
              {(open) ? (<i className='text-xl tabler-chevron-up' />) : (<i className='text-xl tabler-chevron-down' />)}
            </span>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

// Column Definitions
const columnHelper = createColumnHelper();

const useStreamsTableColumns = ({
  filteredData,
  isAdmin,
  isOperator,
  useColumnFilters = true
}) => {
  const { t } = useTranslation();
  const { palette } = useTheme();
  
  const { mode: themeMode } = palette;
  const { defaultDateFormat } = config;

  const [rowData, setRowData] = useState(null);

  const getCellTextClasses = (row) => classnames({
    'flex items-center font-medium': true,
    'text-white': row.getIsExpanded()
  });

  const columns = useMemo(() => {
    const baseColumns = [
      columnHelper.accessor('children', {
        header: '',
        enableSorting: false,
        enableColumnFilter: false,
        cell: ({ row }) => (
          row.getCanExpand() ?
            <button className='cursor-pointer' onClick={row.getToggleExpandedHandler()}>
              {row.getIsExpanded() ? <i className='tabler-chevron-down' /> : <i className='tabler-chevron-right' />}
            </button>
          : ''
        )
      }),
      columnHelper.accessor('id', {
        header: t('columnsHeader.ID'),
        enableSorting: true, // enable/disable sorting for this column
        enableColumnFilter: useColumnFilters, // enable/disable column filtering for this column
        meta: { // settings for TableColumnFilters component
          filterVariant: 'text',
        },
        cell: ({ row }) => (
          <div className={getCellTextClasses(row)}>
            {row.original.id}
          </div>
        )
      }),
      columnHelper.accessor('name', {
        header: t('columnsHeader.Session title'),
        enableSorting: true,
        enableColumnFilter: useColumnFilters,
        meta: { // settings for TableColumnFilters component
          filterVariant: 'text',
        },
        cell: ({ row }) => (
          <LongTextColumn cellTextClasses={getCellTextClasses(row)}>
            {row.original.attributes.name || '-'}
          </LongTextColumn>
        )
      }),
      columnHelper.accessor('broadcast', {
        header: t('columnsHeader.Broadcast'),
        enableSorting: false,
        enableColumnFilter: useColumnFilters,
        meta: { // settings for TableColumnFilters component
          filterVariant: 'select',
          filterField: 'parent_id',
          filterOptions: [
            { value: null, label: t('All') },
            { value: 'null', label: t('Live') },
            { value: 'not null', label: t('Rebroadcast') }
          ]
        },
        cell: ({ row }) => {
          const broadcast = row?.original?.attributes?.parent_id ?? false;
          return (
            <div className={getCellTextClasses(row)}>
              {(broadcast) ? (
                <Chip label={t('Rebroadcast')} color='primary' />
              ) : (
                <Chip label={t('Live')} color='error' />
              )}
            </div>
          );
        }
      }),
      columnHelper.accessor('date_start', {
        header: t('columnsHeader.Date and time'),
        enableSorting: true,
        enableColumnFilter: useColumnFilters,
        sortingFn: 'datetime', // recommended for date columns
        meta: {
          filterVariant: 'text'
        },
        cell: ({ row }) => {
          const date = row?.original?.attributes?.date_start ?? null;
          const formattedDate = date ? moment(date).format(defaultDateFormat) : '-';

          return (
            <div className={getCellTextClasses(row)}>
              {formattedDate}
            </div>
          );
        }
      }),
      columnHelper.accessor('user_name', {
        header: t('columnsHeader.Operator'),
        enableSorting: true,
        enableColumnFilter: useColumnFilters,
        meta: {
          filterVariant: 'text',
          filterField: 'user'
        },
        cell: ({ row }) => (
          <div className={getCellTextClasses(row)}>
            {row.original.attributes.user || '-'}
          </div>
        )
      }),
      columnHelper.accessor('duration', {
        header: t('columnsHeader.Duration'),
        enableSorting: true,
        enableColumnFilter: useColumnFilters,
        meta: {
          filterVariant: 'text'
        },
        cell: ({ row }) => {
          const duration = row?.original?.attributes?.duration ?? null;
          let durationFormated = '-';
          if (duration) {
            let days = 0;
            let seconds = moment.utc(duration * 1000);
            if (seconds > 1000 * 60 * 60 * 24) {
              days = Math.floor(seconds / (1000 * 60 * 60 * 24));
              seconds = moment.utc(seconds - (days * 1000 * 60 * 60 * 24));
            }
            durationFormated = `${days > 0 ? `${days} ${t('days')} ` : ``}${seconds.format('HH:mm:ss')}`;
          }
          return (
            <div className={getCellTextClasses(row)}>
              {durationFormated}
            </div>
          );
        }
      }),
      columnHelper.accessor('recipients', {
        header: t('columnsHeader.Recipients'),
        enableSorting: true,
        enableColumnFilter: useColumnFilters,
        meta: {
          filterVariant: 'text',
          filterField: 'recipient'
        },
        cell: ({ row }) => {
          const recipients = row?.original?.recipients || row?.original?.attributes?.recipients || '0';
          const recipientsValue = (typeof recipients === 'object') ? recipients.length : recipients;

          return (
            <div className={getCellTextClasses(row)}>
              {recipientsValue}
            </div>
          );
        }
      }),
      columnHelper.accessor('session', {
        header: t('columnsHeader.ID Session'),
        enableSorting: true,
        enableColumnFilter: useColumnFilters,
        meta: {
          filterVariant: 'text'
        },
        cell: ({ row }) => {
          const session = row?.original?.session || row?.original?.attributes?.session || '-';
          return (
            <div className={getCellTextClasses(row)}>
              {session}
            </div>
          );
        }
      }),
      columnHelper.accessor('type', {
        header: t('columnsHeader.Type'),
        enableSorting: true,
        enableColumnFilter: useColumnFilters,
        meta: {
          filterVariant: 'select',
          filterOptions: [
            { value: null, label: t('All') },
            { value: 'kurento', label: t('kurento') },
            { value: 'rtsp', label: t('RTSP') }
          ]
        },
        cell: ({ row }) => {
          const streamType = row?.original?.attributes?.stream_type ?? 'kurento';
          return (
            <div className={getCellTextClasses(row)}>
              {streamType}
            </div>
          );
        }
      }),
      columnHelper.accessor('customer_name', {
        header: t('columnsHeader.Collectors 1'),
        enableSorting: true,
        enableColumnFilter: useColumnFilters,
        meta: {
          filterVariant: 'text',
          filterField: 'customers'
        },
        cell: ({ row }) => {
          const collectors = row?.original?.collectors ? row.original.collectors : (row?.original?.attributes?.collectors ?? []);
          const customers = [];
          collectors.map(col => {
            if (col?.attributes?.customer && !customers.find(c => c.id.toString() === col.attributes.customer.id)) {
              customers.push(col.attributes.customer);
            }
          });
          const hasCustomers = (customers?.length > 0);
          return (
            <div className='flex items-center'>
              {hasCustomers ?
                <div className={getCellTextClasses(row)}>
                  {customers.map((col, index) => <Chip key={index} label={col?.attributes?.name ?? '-'} color='primary' />)}
                </div> : <>
                  <div className={`text-center`}><small>-</small></div>
                </>
              }
              {hasCustomers && customers?.length > 2 &&
                <div className='w-100 mt-50'>
                  {/*<Button
                    block
                    color="link"
                    outline
                    size="sm"
                    className='d-flex align-items-center p-0 px-50 font-small-2'
                    onClick={(e) => {
                      e?.preventDefault?.();
                      if (openedRows.includes(`cus${row.id}`)) {
                        //setOpenedRows(openedRows.filter(r => r !== `cus${row.id}`));
                      } else {
                        //setOpenedRows([...openedRows, `cus${row.id}`]);
                      }
                    }}
                  >
                    {openedRows.includes(`cus${row.id}`) &&
                      <Minus size={12} className="flex-shrink-0 me-25" />
                    }
                    {!openedRows.includes(`cus${row.id}`) &&
                      <Plus size={12} className="flex-shrink-0 me-25" />
                    }
                    <span>{t(openedRows.includes(`cus${row.id}`) ? 'show less' : 'show more')}</span>
                  </Button>*/}
                </div>
              }
            </div>
          );
        }
      }),
      columnHelper.accessor('collector_name', {
        header: t('columnsHeader.Collectors 2'),
        enableSorting: true,
        enableColumnFilter: useColumnFilters,
        meta: {
          filterVariant: 'text',
          filterField: 'collectors'
        },
        cell: ({ row }) => {
          const collectors = row?.original?.collectors ? row.original.collectors : (row?.original?.attributes?.collectors ?? []);
          const hasCollectors = (collectors?.length > 0);
          return (
            <div className='flex items-center'>
              {hasCollectors ?
                <div className={getCellTextClasses(row)}>
                  {collectors.map((col, index) => <Chip key={index} label={col?.attributes?.name ?? '-'} color='secondary' />)}
                </div> : <>
                  <div className={`text-center`}><small>-</small></div>
                </>
              }
              {collectors && collectors.length > 2 &&
                <div className='w-100 mt-50'>
                  {/*<Button
                    block
                    color="link"
                    outline
                    size="sm"
                    className='d-flex align-items-center p-0 px-50 font-small-2'
                    onClick={(e) => {
                      e?.preventDefault?.();
                      if (openedRows.includes(`col${row.id}`)) {
                        //setOpenedRows(openedRows.filter(r => r !== `col${row.id}`))
                      } else {
                        //setOpenedRows([...openedRows, `col${row.id}`])
                      }
                    }}
                  >
                    {openedRows.includes(`col${row.id}`) &&
                      <Minus size={12} className="flex-shrink-0 me-25" />
                    }
                    {!openedRows.includes(`col${row.id}`) &&
                      <Plus size={12} className="flex-shrink-0 me-25" />
                    }
                    <span>{t(openedRows.includes(`col${row.id}`) ? 'show less' : 'show more')}</span>
                  </Button>*/}
                </div>
              }
            </div>
          );
        }
      }),
      columnHelper.accessor('action', {
        header: t('columnsHeader.Actions'),
        enableColumnFilter: false,
        enableSorting: false,
        cell: ({ row }) => {
          return (
            <div className='d-flex justify-content-center'>
              {/*!(isOperator && showOnlineList) ? (
                <>
                  <PlayCircle
                    id={`stream${row.id}`}
                    className={`cursor-pointer${row.attributes?.status === 'zakończone' && row.attributes?.source_url && row.attributes?.source_url.length > 0 ? '' : ' opacity-50'}`}
                    size={24}
                    onClick={(e) => {
                      if (row.attributes?.status === 'zakończone' && row.attributes?.source_url && row.attributes?.source_url.length > 0) {
                        navigate(`/stream/view/${row.attributes.session}`)
                      } else {
                        e?.preventDefault?.();
                      }
                    }}
                  />
                  <UncontrolledTooltip placement='top' target={`stream${row.id}`}>
                    {t(row.attributes?.source_url && row.attributes?.source_url.length > 0 ? 'Open in Live Session' : 'No saved video of Live Sessions')}
                  </UncontrolledTooltip>
                </>
              ) : (
                <>
                  <VideoOff
                    id={`online-stream${row.id}`}
                    className={`cursor-pointer`}
                    size={24}
                    onClick={(e) => {
                      e?.preventDefault?.();
                      handleConfirmStopStream(row);
                    }}
                  />
                  <UncontrolledTooltip placement='top' target={`online-stream${row.id}`}>
                    {t('End a Live Session')}
                  </UncontrolledTooltip>
                </>
              )*/}
            </div>
          );
        }
      })
    ];

    return baseColumns;
  }, [filteredData, isAdmin, isOperator, themeMode]);

  return { columns, rowData };
};

export default useStreamsTableColumns;
