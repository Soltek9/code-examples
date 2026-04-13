import { Fragment, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from '@/contexts/DictionaryContext';
import { Typography, Stack, Chip } from '@mui/material';
import { createColumnHelper } from '@tanstack/react-table';
import StaticTable from '@/components/table/StaticTable';
import { initExcelSettings, PreviewTable as PreviewTableMapper } from './ImportStepMapper';

// Column Definitions
const columnHelper = createColumnHelper();

const ImportStepRun = () => {
  const { t } = useTranslation();

  const { watch } = useFormContext();

  const prevSelectedUsers = watch('users');
  const excelFileSettings = watch('excel_file_settings');
  const settingsColumns = watch('settings');
  const firstLine = watch('firstLine');
  const systemId = watch('system_id');

  const userColumns = useMemo(() => {
    const baseColumns = [
      columnHelper.accessor('id', {
        header: t('columnsHeader.ID'),
        cell: ({ row }) => (
          <div className='flex items-center'>
            <Typography color='text.primary' className='font-medium'>
              {row.original.id}
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('email', {
        header: t('columnsHeader.Email'),
        cell: ({ row }) => (
          <div className='flex items-center'>
            <Typography color='text.primary' className='font-medium'>
              {row.original.attributes.email}
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('role', {
        header: t('columnsHeader.Role'),
        cell: ({ row }) => (
          <div className='flex items-center'>
            <Stack direction="row" spacing={1}>
              {(row.original.attributes.role || [])
                .filter(role => Number(role.system_id) === Number(systemId))
                .map((role, index) => (
                  <Chip
                    key={`${index}-${role.name}`}
                    label={role.name}
                    color={role.is_main ? 'primary' : 'secondary'}
                  />
                ))
              }
            </Stack>
          </div>
        )
      }),
    ];

    return baseColumns;
  }, [prevSelectedUsers]);

  const usersData = useMemo(() => (
    (prevSelectedUsers) ? JSON.parse(prevSelectedUsers) : null
  ), [prevSelectedUsers]);

  const settingsColumnsData = useMemo(() => (
    (settingsColumns) ? JSON.parse(settingsColumns) : null
  ), [settingsColumns]);

  const excelData = useMemo(() => {
    if (!excelFileSettings) return null;

    const { data } = initExcelSettings(JSON.parse(excelFileSettings));

    return data;
  }, [excelFileSettings]);

  return (
    <Fragment>
      <div className='mb-1'>
        {(usersData?.length ?? 0) > 0 && (
          <Fragment>
            <StaticTable
              title={t('Users who have access to data')}
              columns={userColumns}
              data={usersData}
            />
            <Typography variant='h5'>
              {t('Total')}: {usersData?.length || 0}
            </Typography>
          </Fragment>
        )}
      </div>
      <div className='mb-1'>
        {(settingsColumnsData?.length ?? 0) > 0 && (excelData?.length ?? 0) > 0 && (
          <PreviewTableMapper
            columns={settingsColumnsData}
            data={excelData}
            firstLine={firstLine}
            fileName={t('Data to import')}
          />
        )}
      </div>
    </Fragment>
  );
};

export default ImportStepRun;
