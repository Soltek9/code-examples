import React, { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Flex, Button, Avatar } from 'antd';
import type { IModalListItemProps } from 'components/common/Modal';
import ProfileBlockedIcon from './ProfileBlockedIcon';
import styles from './ProfileBlockedUserItem.module.scss';
import NoAvatar from 'assets/images/icons/noAvatar.svg';

const BlockedUserModalItem: React.FC<IModalListItemProps> = ({
  item,
  isActive,
  isLast,
  lastElementRef,
  onClick,
}) => {
  const { t } = useTranslation();

  const handleClick = (event?: MouseEvent<HTMLElement>) => {
    event && event.preventDefault();
    onClick?.(item);
  };

  return (
    <Flex
      key={item.id}
      ref={isLast && lastElementRef ? lastElementRef : null}
      vertical={false}
      justify="flex-start"
      align="center"
      flex={3}
    >
      <div className={styles.profileAvatarWrap}>
        <Avatar size={40} src={item.img || NoAvatar} />
      </div>
      <div className={styles.profileUserName}>{item.name || t('labels.noName')}</div>
      <div className={styles.profileUnblockedButtonWrap}>
        <Button
          className={`${styles.profileBlockedItemButton} ${isActive ? styles.profileBlockedItemButton_block : styles.profileBlockedItemButton_unblock}`}
          size="small"
          icon={<ProfileBlockedIcon fillColor={isActive ? '#D55454' : '#3C9F8A'} />}
          onClick={handleClick}
        >
          <div>{isActive ? t('buttons.block') : t('buttons.unblock')}</div>
        </Button>
      </div>
    </Flex>
  );
};

export default BlockedUserModalItem;
