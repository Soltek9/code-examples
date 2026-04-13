import { useState, useMemo } from 'react';
import classnames from 'classnames'
import { createColumnHelper } from '@tanstack/react-table';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import { useTranslation } from '@/contexts/DictionaryContext';
import ConfirmationDialog from '@/components/dialogs/confirmation-dialog';
import OpenDialogOnElementClick from '@/components/dialogs/OpenDialogOnElementClick';

// Column Definitions
const columnHelper = createColumnHelper();

const useImportsTableColumns = ({
  filteredData,
  isAdmin,
  canEdit,
  canDelete,
  handleOpenEditModal,
  handleDeleteImport
}) => {
  const { t } = useTranslation();
  const { palette } = useTheme();

  const { mode: themeMode } = palette;

  const [importData, setImportData] = useState(null);
  const [isIncludeNewImport, setIsIncludeNewImport] = useState(false);

  const handleClickEdit = (row) => {
    setImportData(row.original);
    handleOpenEditModal();
  };

  const handleClickNewImport = (row) => {
    setIsIncludeNewImport(true);
    handleClickEdit(row);
  };

  const resetImportEdit = () => {
    setImportData(null);
    if (isIncludeNewImport) {
      setIsIncludeNewImport(false);
    }
  };

  const isCanEdit = (row) => (canEdit && !row?.original?.attributes?.parent_id);

  const getCellTextClasses = (row) => classnames({
    'flex items-center font-medium': true,
    'text-white': row.getIsExpanded()
  });

  const getCellIconClasses = (baseClass, row) => classnames({
    [baseClass]: true,
    'text-textSecondary': !row.getIsExpanded(),
    'text-white': row.getIsExpanded()
  });

  const columns = useMemo(() => {
    const baseColumns = [
      columnHelper.accessor('children', {
        header: '',
        enableSorting: false,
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
        cell: ({ row }) => (
          <div className={getCellTextClasses(row)}>
            {row.original.id}
          </div>
        )
      }),
      columnHelper.accessor('name', {
        header: t('columnsHeader.Title'),
        cell: ({ row }) => (
          <div className={getCellTextClasses(row)}>
            {row.original.attributes.name}
          </div>
        )
      }),
      columnHelper.accessor('createdAt', {
        header: t('columnsHeader.Date and time'),
        sortingFn: 'datetime', // recommended for date columns
        cell: ({ row }) => {
          const date = new Date(row.original.attributes.createdAt);
          const pad = (n) => n.toString().padStart(2, '0');
          const formattedDate = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;

          return (
            <div className={getCellTextClasses(row)}>
              {formattedDate}
            </div>
          );
        }
      }),
      columnHelper.accessor('action', {
        header: t('columnsHeader.Actions'),
        enableSorting: false,
        cell: ({ row }) => {
          const actions = []
    
          if (isCanEdit(row)) {
            actions.push(
              <IconButton key='edit' onClick={() => handleClickEdit(row)}>
                <i className={classnames(getCellIconClasses('tabler-edit', row))} />
              </IconButton>
            )
            actions.push(
              <IconButton key='add_table' onClick={() => handleClickNewImport(row)}>
                <i className={classnames(getCellIconClasses('tabler-table-plus', row))} />
              </IconButton>
            );
          }

          if (canDelete) {
            actions.push(
              <OpenDialogOnElementClick
                key='delete'
                element={IconButton}
                elementProps={{
                  children: <i className='tabler-trash' />,
                  color: 'error',
                  variant: 'tonal'
                }}
                dialog={ConfirmationDialog}
                dialogProps={{
                  type: 'delete',
                  object: 'import',
                  onConfirm: async (setUserInput) => {
                    await handleDeleteImport(row, setUserInput);
                  }
                }}
              />
            );
          }

          return (<div className='flex items-center gap-2'>{actions}</div>);
        }
      })
    ];
    
    return baseColumns;
  }, [filteredData, isAdmin, themeMode]);

  return {
    columns,
    importData,
    isIncludeNewImport,
    resetImportEdit
  };
};

export default useImportsTableColumns;
