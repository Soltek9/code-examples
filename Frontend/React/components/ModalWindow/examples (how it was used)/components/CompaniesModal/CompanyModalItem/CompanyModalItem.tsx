import React from 'react';
import { useTranslation } from 'react-i18next';
import { Flex, Checkbox } from 'antd';
import type { CheckboxProps } from 'antd';
import type { IModalListItemProps } from 'components/common/Modal';
import styles from './CompanyModalItem.module.scss';

const CompanyModalItem: React.FC<IModalListItemProps> = ({
  item,
  isActive,
  isLast,
  lastElementRef,
  onClick,
}) => {
  const { t } = useTranslation();

  const handleChange: CheckboxProps['onChange'] = (e) => {
    onClick?.(item);
  };

  return (
    <Flex
      key={item.id}
      ref={isLast && lastElementRef ? lastElementRef : null}
      vertical={false}
      justify="flex-start"
      align="center"
      flex={2}
    >
      <div className={styles.companyName}>{item.name || t('labels.noName')}</div>
      <div className={styles.buttonWrap}>
        <Checkbox className='companies-item-checkbox' checked={isActive} onChange={handleChange} />
      </div>
    </Flex>
  );
};

export default CompanyModalItem;
