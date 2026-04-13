import React, { MouseEvent } from 'react';
import { Flex, Avatar } from 'antd';
import type { IModalListItemProps } from 'components/common/Modal';
import NoAvatar from 'assets/images/icons/noAvatar.svg';
import styles from './UserModalItem.module.scss';

interface IUserModalItemProps {
  isInitialItemsDisabled?: boolean;
}

const UserModalItem: React.FC<IModalListItemProps & IUserModalItemProps> = ({
  item,
  isActive,
  isLast,
  lastElementRef,
  isInitialItemsDisabled,
  onClick,
}) => {
  const handleClick = (event?: MouseEvent<HTMLElement>) => {
    event?.preventDefault();

    if (!isInitialItemsDisabled) {
      onClick?.(item);
    }
  };

  return (
    <Flex
      key={item.id}
      ref={isLast && lastElementRef ? lastElementRef : null}
      className={`${styles.modalItem} ${isActive ? styles.active : ''} ${
        isInitialItemsDisabled ? styles.disabledItem : ''
      }`}
      vertical={false}
      justify="flex-start"
      align="center"
      flex={3}
      onClick={handleClick}
    >
      <div className={styles.modalItemAvatarWrap}>
        <Avatar size={40} src={item.img || NoAvatar} />
      </div>
      <div className={styles.modalItemUserName}>{item.name}</div>
    </Flex>
  );
};

export default UserModalItem;
