import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from 'store';
import { Input } from 'antd';
import useDebounce from 'hooks/useDebounce';
import type { IModalSearchInputProps, TOnChangeSearch } from 'components/common/Modal';
import { setSearchQuery } from '../../AddPeopleToCallModal/slice';
import SearchSvg from 'assets/images/icons/SearchIcon.svg';
import styles from './PeopleSearchInput.module.scss';

const PeopleSearchInput: React.FC<IModalSearchInputProps> = ({
  placeholder = 'Search',
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { searchQuery } = useSelector(({ addPeopleToCall }: RootState) => addPeopleToCall);
  const [value, setValue] = useState(searchQuery);
  const debouncedSearch = useDebounce(value, 400);

  const inputPlaceholder: string = placeholder || 'Search';

  const handleChange: TOnChangeSearch = (event) => {
    const val = event?.target?.value || '';
    setValue(val);
  };

  useEffect(() => {
    if (searchQuery !== value) {
      setValue(searchQuery);
    }
  }, [searchQuery]);

  useEffect(() => {
    if (debouncedSearch.trim() !== searchQuery) {
      dispatch(setSearchQuery(debouncedSearch.trim()));
    }
  }, [debouncedSearch]);

  return (
    <Input
      className={styles.searchInput}
      placeholder={inputPlaceholder}
      prefix={<img src={SearchSvg} alt={inputPlaceholder} />}
      value={value}
      onChange={handleChange}
      style={{ margin: '20px 0 20px 0' }}
    />
  );
};

export default PeopleSearchInput;
