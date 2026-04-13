import { useMemo } from 'react';
import { Button, InputAdornment } from '@mui/material';
import { useTranslation } from '@/contexts/DictionaryContext';
import { useTableColumnFilters } from '@/hooks';
import { DebouncedInput, SelectInput } from '../inputs';

const TableDefaultColumnFilters = ({ table, column }) => {
  const { id: columnId, columnDef } = column;
  const {
    filterVariant = null,
    filterField = '',
    placeholder = '',
    filterOptions = [],
    multiselect = false
  } = columnDef?.meta ?? {};

  if (!filterVariant) return null;

  const { t } = useTranslation();

  const fieldName = useMemo(() => filterField || columnId, [columnId, filterField]);

  const {
    value: columnFilterValue,
    update: updateFilters
  } = useTableColumnFilters(table, fieldName);

  const filterVariantComponents = {
    text: () => (
      <DebouncedInput
        className='w-full border rounded shadow'
        placeholder={placeholder || `${t(`Search`)}...`}
        debounce={1000}
        type="text"
        value={columnFilterValue}
        onChange={updateFilters}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position='end'>
                <Button
                  className='min-is-0'
                  variant='text'
                  size='small'
                  onClick={() => updateFilters('')}
                >
                  <i className='tabler-x' />
                </Button>
              </InputAdornment>
            )
          }
        }}
      />
    ),
    select: () => (
      <SelectInput
        placeholder={placeholder || `${t(`Search`)}...`}
        disableClearable={false}
        options={filterOptions}
        multiselect={multiselect}
        value={columnFilterValue}
        setValue={updateFilters}
      />
    )
  };

  const FilterVariantComponent = filterVariantComponents[filterVariant] || null;

  if (!FilterVariantComponent) return null;

  return (
    <div className='mb-1'>
      <FilterVariantComponent />
    </div>
  );
};

export default TableDefaultColumnFilters;
