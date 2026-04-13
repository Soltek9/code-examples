import React, { useState, MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import Modal, { TModalListItem } from 'components/common/Modal';
import ProfileBlockedUserItem from './ProfileBlockedUserItem';
import useBlockedUsers from './hooks/useBlockedUsers';
import styles from '../Profile.module.scss';

export interface IProfileBlockedUsersProps {}

const ProfileBlockedUsers: React.FC<IProfileBlockedUsersProps> = () => {
  const { t } = useTranslation();

  const { isLoading, blockedUsersList, handleUnblock, total, lastElementRef } = useBlockedUsers();

  const [isModalBlockedUsersOpen, setIsModalBlockedUsersOpen] = useState(false);

  const showBlockedUsersModal = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (blockedUsersList.length > 0) {
      setIsModalBlockedUsersOpen(true);
    }
  };
  const hideBlockedUsersModal = () => setIsModalBlockedUsersOpen(false);
  const handleBlockedUsersSelect = (unblockedUsers: TModalListItem[]) => {
    if (unblockedUsers.length) {
      handleUnblock?.(
        unblockedUsers.map(({ id }: TModalListItem) => id),
        hideBlockedUsersModal
      );
    }
  };

  return (
    <div className={styles.inputWrapperLang}>
      <div
        className={`${styles.languageSelectWrapper} ${styles.languageSelectWrapperCentered}`}
        onMouseDown={showBlockedUsersModal}
      >
        <span>{t('screens.profiles.blockedUsers', { blockedUsers: total })}</span>
      </div>
      <Modal
        title={<div className="custom-modal-title">{t('labels.blockedUsers')}</div>}
        open={isModalBlockedUsersOpen}
        multiSelect
        isLoading={isLoading}
        isSaving={isLoading}
        items={blockedUsersList}
        buttonTitle={t('buttons.save')}
        listItemComponent={ProfileBlockedUserItem}
        lastElementRef={lastElementRef}
        onOk={handleBlockedUsersSelect}
        onCancel={hideBlockedUsersModal}
      />
    </div>
  );
};

export default ProfileBlockedUsers;
