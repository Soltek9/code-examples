import React from 'react';
import { useTranslation } from 'react-i18next';
import { Flex, Switch } from 'antd';
import type { IModalListItemProps } from 'components/common/Modal';
import styles from './ShareRecordsItem.module.scss';

const ShareRecordsItem: React.FC<IModalListItemProps> = ({
  item,
  isActive,
  onClick,
}) => {
  const { t } = useTranslation();

  const handleChange = (checked: boolean) => {
    onClick?.(item);
  };

  return (
    <Flex
      key={item.id}
      vertical={false}
      justify="flex-start"
      align="center"
      flex={2}
    >
      <div className={styles.shareRecordsItemName}>
        {item.name || t('labels.noName')}
      </div>
      <div className={styles.shareRecordsItemButtonWrap}>
        <Switch
          className="share-switch-large"
          defaultChecked={isActive}
          onChange={handleChange}
        />
      </div>
    </Flex>
  );
};

export default ShareRecordsItem;
