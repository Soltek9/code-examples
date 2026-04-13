import { useEffect, useState, useMemo } from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import {
  FormControlLabel,
  Checkbox,
  Chip,
  MenuItem,
  Select,
  Typography,
  Paper
} from '@mui/material';
import { red } from '@mui/material/colors';
import { createColumnHelper } from '@tanstack/react-table';
import { useTranslation } from '@/contexts/DictionaryContext';
import DebouncedInput from '@/components/inputs/DebouncedInput';
import StaticTable from '@/components/table/StaticTable';

// Column Definitions
const columnHelper = createColumnHelper();

export const fieldTypes = [
  { label: 'Double', value: 'double' },
  { label: 'String', value: 'string' },
  { label: 'Object', value: 'object' },
  { label: 'Array', value: 'array' },
  { label: 'Binary data', value: 'binData' },
  { label: 'ObjectId', value: 'objectId' },
  { label: 'Boolean', value: 'bool' },
  { label: 'Date', value: 'date' },
  { label: 'Null', value: 'null' },
  { label: 'Regular Expression', value: 'regex' },
  { label: 'JavaScript', value: 'javascript' },
  { label: '32-bit integer', value: 'int' },
  { label: 'Timestamp', value: 'timestamp' },
  { label: '64-bit integer', value: 'long' },
  { label: 'Decimal128', value: 'decimal' },
  { label: 'Min key', value: 'minKey' },
  { label: 'Max key', value: 'maxKey' }
];

export const initExcelSettings = (excelSettings) => {
  if (!excelSettings) return null;

  const { sheetData, sheetNames, columns } = excelSettings;

  const worksheetName = sheetNames?.[0];
  const data = sheetData?.[worksheetName];
  const [dataFirstLine] = data;

  const columnsSettings = (columns || []).map((columnName) => {
    const defaultName = columnName;
    const name = (dataFirstLine && dataFirstLine[columnName] && dataFirstLine[columnName].trim() !== '-') ? dataFirstLine[columnName] : '';

    return {
      value: columnName,
      label: columnName,
      column: columnName,
      name:  name || defaultName,
      type: 'string' // default type
    };
  });

  return {
    worksheetName,
    columns,
    columnsSettings,
    data
  };
};

export const PreviewTable = ({ columns, data, fileName, firstLine }) => {
  if (!columns || columns.length === 0) return null;

  const tableColumns = useMemo(() => {
    if (!columns) return null;
    return columns.map((col, index) => {
      return columnHelper.accessor(col.column, {
        header: col.name,
        cell: ({row}) => (
          <div key={`${index}-${col.column}-header`} className='flex items-center'>
            <Typography color='text.primary' className='font-medium uppercase'>
              {row.original[col.column]}
            </Typography>
          </div>
        )
      });
    });
  }, [columns]);

  const tableData = useMemo(() => {
    if (!data) return null;
    return data.slice(firstLine ? 0 : 1);
  }, [data, firstLine]);

  return (
    <div className='mt-6 mb-4'>
      <StaticTable
        title={fileName ? `Preview ${fileName}` : null}
        columns={tableColumns}
        data={tableData}
      />
    </div>
  );
}

const ImportStepMapper = () => {
  const { t } = useTranslation();
  const [columns, setColumns] = useState(null);

  const {
    control,
    watch,
    formState: { errors },
    setValue
  } = useFormContext();

  const importId = watch('id');
  const parentId = watch('parent_id');
  const settings = watch('settings');
  const fileName = watch('collection_name');
  const firstLine = watch('firstLine');
  const excelFileSettings = watch('excel_file_settings');

  const isEdit = !!importId;
  const isIncludeNewImport = !!parentId;

  const isNew = useMemo(() => (!isEdit && !isIncludeNewImport), [isEdit, isIncludeNewImport]);

  const selectedColumns = useMemo(() => (
    (settings) ? JSON.parse(settings) : null
  ), [settings]);

  const excelSettings = useMemo(() => (
    (excelFileSettings) ? JSON.parse(excelFileSettings) : null
  ), [excelFileSettings]);

  const initializedSettings = useMemo(() => (
    initExcelSettings(excelSettings)
  ), [excelSettings]);

  const setSettings = (columnsSettings) => {
    const settings = (Array.isArray(columnsSettings) && columnsSettings.length > 0) ? JSON.stringify(columnsSettings) : '';
    setValue('settings', settings, { shouldValidate: true });
  }

  const isSelected = (col) => (
    (selectedColumns || []).some(c => c.value === col.value)
  );

  // Handles methods
  const handleToggleColumn = (col) => {
    if (isSelected(col)) {
      const columnsSettings = (selectedColumns || []).filter(c => c.value !== col.value); // remove column
      setSettings(columnsSettings);
    } else {
      const columnsSettings = [...(selectedColumns || []), col]; // add column
      setSettings(columnsSettings);
    }
  }

  const handleNameChange = (originalValue, newName) => {
    const columnsSettings = (selectedColumns || []).map(col => (col.value === originalValue ? { ...col, name: newName } : col));
    setSettings(columnsSettings);
  }

  const handleTypeChange = (originalValue, newType) => {
    const columnsSettings = (selectedColumns || []).map(col => (col.value === originalValue ? { ...col, type: newType } : col));
    setSettings(columnsSettings);
  }

  useEffect(() => {
    if (initializedSettings?.columnsSettings) {
      setColumns(initializedSettings.columnsSettings);

      if (!settings) {
        setSettings(initializedSettings.columnsSettings);
      }
    }
  }, [initializedSettings]);

  return (
    <div>
      <Controller
        name="settings"
        control={control}
        render={({ field }) => (<input {...field} type="hidden" />)}
      />

      {isNew && (
        <Paper className='p-5' elevation={8}>
          <Controller
            name="firstLine"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={(
                  <Checkbox
                    {...field}
                    checked={(firstLine) ? 1 : 0}
                    onChange={e => setValue('firstLine', !!(e.target.checked))}
                  />
                )}
                label={t('imports.includeFirstLine')}
              />
            )}
          />

          <Typography className='mt-2 mb-1' variant='h5'>
            {t('imports.displayedColumns')}
          </Typography>

          <div className='mt-2 mb-4 flex flex-wrap'>
            {(columns || []).map((col, index) => {
              const selected = isSelected(col);
              return (
                <Chip
                  key={`${index}-${col.value}`}
                  className='m-2'
                  label={col.label}
                  onClick={() => handleToggleColumn(col)}
                  color={selected ? 'primary' : 'default'}
                  variant={selected ? 'filled' : 'outlined'}
                />
              );
            })}
          </div>

          <div className='flex gap-4 mb-4 pl-0 uppercase'>
            <Typography className='font-bold text-center' sx={{ width: 60 }}>
              {t('Column')}
            </Typography>
            <Typography className='flex-1 font-bold text-center'>
              {t('Field name in the database')}
            </Typography>
            <Typography className='font-bold text-center' sx={{ minWidth: 200 }}>
              {t('Field type')}
            </Typography>
          </div>

          {((selectedColumns || []).sort((a, b) => a.label.localeCompare(b.label))).map(col => (
            <div key={col.value} className='flex items-center gap-4 mt-2 min-h-10'>
              <Typography variant='h5' className='text-center leading-40' sx={{ width: 60 }}>
                {col.label}
              </Typography>

              <DebouncedInput
                className='flex-1'
                value={col.name}
                onChange={valueName => {
                  handleNameChange(col.value, valueName);
                }}
                placeholder={t('columnsHeader.Name')}
                sx={{
                  '& .MuiInputBase-root': {
                    height: 40,
                    minHeight: 40
                  },
                  '& .MuiInputBase-input': {
                    height: '100%',
                    padding: '8px 12px',
                    boxSizing: 'border-box'
                  }
                }}
              />

              <Select
                value={col.type}
                onChange={e => handleTypeChange(col.value, e?.target?.value)}
                sx={{
                  minWidth: 200,
                  height: 40,
                  '& .MuiSelect-select': {
                    height: 40,
                    minHeight: 40,
                    display: 'flex',
                    alignItems: 'center',
                    paddingRight: '32px',
                    boxSizing: 'border-box'
                  }
                }}
              >
                {fieldTypes.map(type => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </Select>
            </div>
          ))}
        </Paper>
      )}

      {errors.settings && <Typography color='error' sx={{ color: red[500] }}>{errors.settings.message}</Typography>}

      <PreviewTable
        columns={selectedColumns}
        data={initializedSettings?.data || []}
        fileName={fileName}
        firstLine={firstLine}
      />
    </div>
  );
}

export default ImportStepMapper;
