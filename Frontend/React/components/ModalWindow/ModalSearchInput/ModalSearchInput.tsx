import React from 'react';
import { Input } from 'antd';
import Search from 'assets/images/icons/SearchIcon.svg';
import styles from './ModalSearchInput.module.scss';

export type TOnChangeSearch = (event: React.ChangeEvent<HTMLInputElement>) => void;

export interface IModalSearchInputProps {
  value?: string;
  placeholder?: string;
  onChange?: TOnChangeSearch;
}

const ModalSearchInput: React.FC<IModalSearchInputProps> = ({
  value = '',
  placeholder = 'Search',
  onChange
}) => {
  const inputPlaceholder: string = placeholder || 'Search';
  const handleChange: TOnChangeSearch = (event) => {
    onChange?.(event);
  };

  return (
    <Input
      className={styles.searchInput}
      placeholder={inputPlaceholder}
      prefix={<img src={Search} alt={inputPlaceholder} />}
      value={value}
      onChange={handleChange}
      style={{ margin: '20px 0 20px 0' }}
    />
  );
};

export default ModalSearchInput;
