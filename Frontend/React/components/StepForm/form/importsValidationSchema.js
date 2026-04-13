import {
  object,
  string,
  pipe,
  nonEmpty,
  minLength,
  custom
} from 'valibot';

export const importNameValidationSchema = object({
  name: pipe(
    string(),
    nonEmpty('Name is required'),
    minLength(3, 'Name must be at least 3 characters long')
  )
});

export const allowedTypes = [
  'application/vnd.ms-excel', // .xls
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
  'application/xlsx',
  'application/xls', // rarely used, not always correct
  'text/csv',
  'application/octet-stream' // maybe in .xls
];

export const importUploadFileValidationSchema = object({
  file: pipe(
    custom(
      (files) => {
        if (Array.isArray(files)) {
          const [f] = files;
          const { file } = f || {};

          if (!file) return false;

          return file instanceof File && allowedTypes.includes(file.type);
        }
        return false;
      },
      'Invalid file type. Please upload an Excel or CSV file.'
    ),
    nonEmpty('File is required')
  )
});

export const importMapperValidationSchema = object({
  settings: pipe(
    string(),
    nonEmpty('Settings is required')
  ),
});

export const importAccessSettingsValidationSchema = object({
  users: pipe(
    custom(
      (users) => {
        const usersArr = (users) ? JSON.parse(users) : null;
        if (Array.isArray(usersArr)) {
          return !!(usersArr.length > 0);
        }
        return false;
      },
      'At least one user must be selected'
    ),
    nonEmpty('Users is required'),
  )
});

export const importUploadFileFullValidationSchema = object({
  ...importNameValidationSchema.entries,
  ...importUploadFileValidationSchema.entries
});

export const fullValidationSchema = object({
  ...importNameValidationSchema.entries,
  ...importUploadFileValidationSchema.entries,
  ...importMapperValidationSchema.entries,
  ...importAccessSettingsValidationSchema.entries
});
