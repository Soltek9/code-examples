import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Segmented } from 'antd';
import Modal, { type TModalListItem, IModalButtonComponentProps, IModalListItemProps, TOnChange } from 'components/common/Modal';
import Button from 'components/common/Buttons/Button';
import UserModalItem from 'components/common/UserList/UserModalItem';
import PeopleSearchInput from './PeopleSearchInput';
import { useAddPeopleContent } from './hooks';
import AskGeolocation from 'features/AskGeolocation';
import styles from './AddPeopleToCallModal.module.scss';

interface IAddPeopleToCallModalProps {
  open: boolean;
  selectedItems?: TModalListItem[];
  onOk: (values: any) => void;
  onCancel: (values?: any) => void;
}

interface IAddPeopleToCallButton {
  count: number;
}

const AddPeopleToCallButton: React.FC<IModalButtonComponentProps & IAddPeopleToCallButton> = ({
  count,
  loading,
  disabled,
  onClick,
}) => {
  const { t } = useTranslation();

  return (
    <Button variant="Brown" loading={loading} disabled={disabled} onClick={onClick}>
      {t('buttons.add')} {count ? `(${count})` : ''}
    </Button>
  );
};

const AddPeopleToCallModal: React.FC<IAddPeopleToCallModalProps> = ({
  open = false,
  selectedItems = [],
  onOk,
  onCancel,
}) => {
  const { t } = useTranslation();

  const [newUsersCount, setNewUsersCount] = useState<number>(0);

  const onChangePeople: TOnChange = (users) => {
    const selectUsers = (users && Array.isArray(users)) ? users : ((users) ? [users] : []);
    const activeUsersIds = selectedItems?.map((selected) => selected.id) || [];
    const selectedUsersIds = selectUsers?.map((selected) => selected.id) || [];
    const difference = selectedUsersIds.filter(id => !activeUsersIds.includes(id));

    setNewUsersCount(difference?.length || 0);
  };

  const {
    elementRef,
    activeTab,
    isLoading,
    usersList,
    tabs,
    handleTabChange,
    handleLastElementRef,
    handleChangeSelectedUsers,
  } = useAddPeopleContent({
    visible: open,
    onChange: onChangePeople
  });

  const handleOk = (items: TModalListItem[]) => {
    onOk?.(items);
  };

  const handleCancel = () => {
    onCancel?.();
  };

  const ButtonComponent = (props: IModalButtonComponentProps) => {
    return (
      <AddPeopleToCallButton
        {...props}
        count={newUsersCount}
      />
    );
  }

  const ListItemComponent = (props: IModalListItemProps) => (
    <UserModalItem
      {...props}
      isInitialItemsDisabled={selectedItems.some(
        (selected) => selected.id === props.item.id
      )}
    />
  );

  return (
    <Modal
      title={<div className="custom-modal-title">{t('headers.addPeopleToCall')}</div>}
      open={open}
      items={usersList}
      selectedItems={selectedItems || []}
      multiSelect
      isSearching
      isLoading={isLoading}
      buttonComponent={ButtonComponent}
      listItemComponent={ListItemComponent}
      searchInputComponent={PeopleSearchInput}
      searchPlaceholder={t('screens.organizeCall.search')}
      lastElementRef={handleLastElementRef()}
      destroyOnClose={false}
      onOk={handleOk}
      onCancel={handleCancel}
      onChange={handleChangeSelectedUsers}
    >
      <div ref={elementRef} className={styles.container}>
        {activeTab === 'nearYou' && <AskGeolocation />}
        <Segmented
          className={styles.segmented}
          block={false}
          size="large"
          value={activeTab}
          options={Object.keys(tabs).map((tabName, i) => ({
            label: (
              <div
                key={`${i}_${tabName}`}
                className={`${styles.segmentedItem} ${(activeTab === tabName) ? styles.segmentedItemSelected : ''}`}
              >
                {t(`tabs.${tabName}`)}
              </div>
            ),
            value: tabName
          }))}
          onChange={(value) => handleTabChange(value.toString())}
        />
      </div>
    </Modal>
  );
};

export default AddPeopleToCallModal;
