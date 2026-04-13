import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Modal, { type TModalListItem, type TOnSearch, type TOnChange } from 'components/common/Modal';
import CompanyModalItem from './CompanyModalItem';
import { useCompaniesList, useCompaniesModal } from './hooks';
import './companiesCheckbox.css';

export { useCompaniesModal };

export interface ICompaniesModalProps {
  open: boolean;
  value?: any;
  onOk: TOnChange;
  onCancel: () => void;
}

const CompaniesModal: React.FC<ICompaniesModalProps> = ({
  open = false,
  value,
  onOk,
  onCancel,
}) => {
  const { t } = useTranslation();

  const [includedCompanies, setIncludedCompanies] = useState<(string | number)[]>([]);

  const {
    isLoading,
    companiesList,
    setSearchQuery,
    lastElementRef,
  } = useCompaniesList(open, includedCompanies);

  const handleSelect = (companies: TModalListItem[]) => {
    if (companies.length) {
      onOk(companies);
    }
  };

  const handleSearch: TOnSearch = (value) => {
    setSearchQuery(value);
  }

  useEffect(() => {
    setIncludedCompanies(value?.map((v: any) => v?.id).filter((v: any) => !!v) || []);
  }, [value?.length]);

  return (
    <Modal
      title={<div className="custom-modal-title">{t('Add Company')}</div>}
      open={open}
      multiSelect
      isLoading={isLoading}
      isSaving={false}
      isSearching
      items={companiesList}
      buttonTitle={t('Add')}
      listItemComponent={CompanyModalItem}
      lastElementRef={lastElementRef}
      onOk={handleSelect}
      onCancel={onCancel}
      onSearch={handleSearch}
    />
  );
};

export default CompaniesModal;
