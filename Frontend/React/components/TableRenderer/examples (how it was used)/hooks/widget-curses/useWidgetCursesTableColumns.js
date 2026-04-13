import { useState, useMemo } from 'react';
import { createColumnHelper } from '@tanstack/react-table';
import IconButton from '@mui/material/IconButton';
import { useTranslation } from '@/contexts/DictionaryContext';
import ConfirmationDialog from '@/components/dialogs/confirmation-dialog';
import OpenDialogOnElementClick from '@/components/dialogs/OpenDialogOnElementClick';

// Column Definitions
const columnHelper = createColumnHelper();

const useWidgetCursesTableColumns = ({
  filteredData,
  isAdmin,
  canEdit,
  canDelete,
  handleOpenModal,
  handleDeleteWord
}) => {
  const { t } = useTranslation();

  const [defaultValues, setDefaultValues] = useState(null);

  const handleClick = (row) => {
    setDefaultValues(row.original);
    handleOpenModal();
  };

  const resetDefaultValues = () => {
    setDefaultValues(null);
  };

  const columns = useMemo(() => {
    const baseColumns = [
      columnHelper.accessor('id', {
        header: t('columnsHeader.ID'),
        cell: ({ row }) => (
          <div className='flex items-center font-medium'>
            {row.original.id}
          </div>
        )
      }),
      columnHelper.accessor('word', {
        header: t('columnsHeader.Word'),
        cell: ({ row }) => (
          <div className='flex items-center font-medium'>
            {row.original.attributes.word}
          </div>
        )
      }),
      columnHelper.accessor('action', {
        header: t('columnsHeader.Actions'),
        cell: ({ row }) => {
          const actions = []
  
          if (canEdit) {
            actions.push(
              <IconButton key='edit' onClick={() => handleClick(row)}>
                <i className='tabler-edit text-textSecondary' />
              </IconButton>
            );
          }
  
          if (canDelete) {
            actions.push(
              <OpenDialogOnElementClick
                key='delete'
                element={IconButton}
                elementProps={{
                  children: <i className='tabler-trash text-textSecondary' />,
                  color: 'error',
                  variant: 'tonal'
                }}
                dialog={ConfirmationDialog}
                dialogProps={{
                  type: 'delete',
                  object: 'widget-curses',
                  onConfirm: async (setUserInput) => {
                    await handleDeleteWord(row, setUserInput);
                  }
                }}
              />
            );
          }
  
          return (<div className='flex items-center gap-2'>{actions}</div>);
        },
        enableSorting: false
      })
    ]

    return baseColumns
  }, [filteredData, isAdmin]);

  return {
    columns,
    defaultValues,
    setDefaultValues,
    resetDefaultValues
  };
};

export default useWidgetCursesTableColumns;
