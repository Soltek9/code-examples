import React, { MouseEvent } from 'react';
import NoAvatar from 'assets/images/icons/noAvatar.svg';
import styles from './ModalListItem.module.scss';

export type TModalListItem = {
  id: number;
  name: string;
  img?: string;
  disableAvatar?: boolean;
};

export interface IModalListItemProps {
  item: TModalListItem;
  isActive: boolean;
  isLast?: boolean;
  lastElementRef?: (node: Element | null) => void;
  onClick: (item: TModalListItem) => void;
}

const ModalListItem: React.FC<IModalListItemProps> = ({
  item,
  isActive,
  isLast,
  lastElementRef,
  onClick,
}) => {
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    onClick?.(item);
  };

  return (
    <div
      key={item.id}
      ref={isLast && lastElementRef ? lastElementRef : null}
      className={`${styles.item} ${isActive ? styles.active : ''}`}
      onClick={handleClick}
    >
      {!item.disableAvatar && (
        <div
          className={styles.flagIcon}
          style={{
            backgroundImage: `url(${item.img || NoAvatar})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundSize: '140%',
          }}
        />
      )}
      <span style={{ paddingLeft: 6 }}>{item.name}</span>
    </div>
  );
};

export default ModalListItem;
