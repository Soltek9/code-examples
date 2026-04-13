import { useCallback, useEffect, useRef, useState, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { Typography } from '@mui/material';
import { red } from '@mui/material/colors';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from '@/contexts/DictionaryContext';
import { loadUsers } from '@/redux/reducers/users';
import { cleanParams } from '@/utils/object';
import SelectInput from '@/components/inputs/SelectInput';
import { mapUserItem } from '../ImportForm';
import { warn } from '@/lib/log';

export const mapUserOption = (user) => ({
  value: user.id,
  label: user.attributes.email,
  user
});

const ImportStepAccessSettings = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const isUsersLoading = useRef(false);

  const [open, setOpen] = useState(false);
  const [loadedUsers, setLoadedUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);

  const {
    control,
    formState: { errors },
    setValue,
    watch
  } = useFormContext();

  const prevSelectedUsers = watch('users');
  const systemId = watch('system_id');

  const fetchUsersList = useCallback(async () => {
    isUsersLoading.current = true;

    const params = cleanParams({
      options: { simple: true },
      //'filter[email]': searchQuery,
      'filter[system_id]': systemId
    });

    dispatch(loadUsers({ url: 'users', params })).then(resp => {
      if (resp.payload) {
        const { data } = resp.payload;
        const usersList = (data ?? []).map(mapUserOption);
        setLoadedUsers(usersList);
      }
    }).catch(err => {
      warn('Error fetching users list', err);
    }).finally(() => {
      isUsersLoading.current = false;
    });
  }, [dispatch]);

  const handleOpen = () => {
    setOpen(true);
    if (!(loadedUsers?.length > 0) && !isUsersLoading.current) {
      (async () => {
        await fetchUsersList();
      })();
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleUpdateSelectedUsers = (option) => {
    if (Array.isArray(option)) {
      const updatedSelectedUsers = option.map(u => mapUserItem(u.user || u));
      setSelectedUsers([...updatedSelectedUsers]);
    }
  };

  const users = useMemo(() => {
    const merged = [...(loadedUsers || [])];
    (selectedUsers ?? []).forEach((opt) => {
      if (!merged.find((o) => Number(o.value) === Number(opt.id))) {
        merged.push(mapUserOption(opt));
      }
    });
    return merged;
  }, [loadedUsers, selectedUsers]);

  const selectedValues = useMemo(() => (
    (selectedUsers ?? []).map(u => Number(u.id))
  ), [selectedUsers]);

  const selectedOptions = useMemo(() => (
    (users ?? []).filter(opt => selectedValues.includes(Number(opt.value)))
  ), [users, selectedValues]);

  useEffect(() => {
    if (prevSelectedUsers && !(selectedUsers?.length > 0)) {
      handleUpdateSelectedUsers(JSON.parse(prevSelectedUsers));
    }
  }, [prevSelectedUsers]);

  useEffect(() => {
    setValue('users', JSON.stringify(selectedUsers));
  }, [selectedUsers]);

  return (
    <div className='flex flex-col gap-4'>
      <Typography variant='h5'>{t('Users who have access to data')}</Typography>
      {(Array.isArray(users)) && (
        <Controller
          name='users'
          control={control}
          render={({ field }) => {
            return (
              <SelectInput
                {...field}
                placeholder={t('Enter the user email')}
                open={open}
                onOpen={handleOpen}
                onClose={handleClose}
                loading={isUsersLoading.current}
                options={users}
                multiselect
                disableClearable
                setFullValue
                getOptionLabel={option => option.label}
                value={selectedOptions}
                setValue={handleUpdateSelectedUsers}
              />
            )
          }}
        />
      )}
      {errors.users && <Typography color='error' sx={{ color: red[500] }}>{errors.users.message}</Typography>}
    </div>
  );
}

export default ImportStepAccessSettings;
