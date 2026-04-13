import { useMemo, Fragment } from 'react';
import { useDispatch } from 'react-redux';
import { useFormContext, Controller } from 'react-hook-form';
import { Typography } from '@mui/material';
import { red } from '@mui/material/colors';
import { useTranslation } from '@/contexts/DictionaryContext';
import { warn } from '@/lib/log';
import TableUploader from '@/components/TableUploader';
import DebouncedInput from '@/components/inputs/DebouncedInput';
import { excelToJson } from '@/redux/reducers/imports';

const ImportStepUploadFile = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    control,
    watch,
    formState: { errors },
    setValue
  } = useFormContext();

  const importId = watch('id');
  const parentId = watch('parent_id');
  const fileValue = watch('file');
  const isEdit = !!importId;
  const isIncludeNewImport = !!parentId;

  const hasUploader = useMemo(() => (!isEdit || (isEdit && isIncludeNewImport)), [isEdit, isIncludeNewImport]);

  const handleFileChange = (fileObject) => {
    const [fileWrapper] = fileObject ?? [];

    if (fileWrapper?.file instanceof File) {
      const formData = new FormData();
      formData.append('file', fileWrapper.file);

      setValue('collection_name', fileWrapper.file.name);

      dispatch(excelToJson(formData)).then(r => {
        if (r?.payload) {
          const { success, ...result } = r.payload;
          setValue('excel_file_settings', JSON.stringify(result));
        } else {
          setValue('excel_file_settings', '');
        }
      }).catch(e => {
        warn(e);
        setValue('excel_file_settings', '');
      });
    } else {
      warn(t('Invalid file type. Please upload a valid Excel file.'));
    }
  };

  return (
    <Fragment>
      <Controller
        name="collection_name"
        control={control}
        render={({ field }) => (<input {...field} type="hidden" />)}
      />
      <Controller
        name="excel_file_settings"
        control={control}
        render={({ field }) => (<input {...field} type="hidden" />)}
      />

      <Controller
        name='name'
        control={control}
        render={({ field }) => (
          <DebouncedInput
            {...field}
            label={t('imports.name')}
            labelTag='h5'
            error={!!errors.name}
            helperText={errors.name?.message || ''}
            fullWidth
            placeholder={t('imports.name')}
          />
        )}
      />

      {hasUploader && (
        <div className='mt-4'>
          <Typography variant='h5'>{t('imports.uploadFile')}</Typography>
          <Controller
            name='file'
            control={control}
            render={({ field }) => (
              <TableUploader
                value={fileValue}
                onChange={file => {
                  field.onChange(file);
                  handleFileChange(file);
                }}
              />
            )}
          />
          {errors.file && <Typography color='error' sx={{ color: red[500] }}>{errors.file.message}</Typography>}
        </div>
      )}
    </Fragment>
  );
}

export default ImportStepUploadFile;
