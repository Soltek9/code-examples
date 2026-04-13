import React from 'react';
import { useTranslation } from 'react-i18next';
import { Segmented } from 'antd';
import ModalContentSingle from 'components/common/Modal/ModalContentSingle';
import type { TModalListItem, TOnChange } from 'components/common/Modal';
import UserModalItem from 'components/common/UserList/UserModalItem';
import PeopleSearchInput from './PeopleSearchInput';
import { useAddPeopleContent } from './hooks';
import styles from './AddPeopleToCallModal.module.scss';
import AskGeolocation from 'features/AskGeolocation';

export interface IAddPeopleToCallProps {
  visible: boolean;
  selectedItems?: TModalListItem[];
  onChange?: TOnChange;
}

const AddPeopleToCall: React.FC<IAddPeopleToCallProps> = ({
  visible = false,
  selectedItems = [],
  onChange,
}) => {
  const { t } = useTranslation();

  const {
    elementRef,
    activeTab,
    isLoading,
    usersList,
    tabs,
    handleTabChange,
    handleLastElementRef,
    handleChangeSelectedUsers,
  } = useAddPeopleContent({ visible, onChange });

  return (
    <React.Fragment>
      {activeTab === 'nearYou' && <AskGeolocation />}
      <div ref={elementRef} className={styles.container}>
        <Segmented
          className={styles.segmented}
          block={false}
          size="large"
          value={activeTab}
          options={Object.keys(tabs).map((tabName, i) => ({
            label: (
              <div
                key={`${i}_${tabName}`}
                className={`${styles.segmentedItem} ${activeTab === tabName ? styles.segmentedItemSelected : ''}`}
              >
                {t(`tabs.${tabName}`)}
              </div>
            ),
            value: tabName,
          }))}
          onChange={(value) => handleTabChange(value.toString())}
        />
      </div>
      <ModalContentSingle
        items={usersList || []}
        selectedItems={selectedItems || []}
        height="150px"
        isLoading={isLoading}
        multiSelect
        isSearching
        searchPlaceholder={t('screens.organizeCall.search')}
        searchInputComponent={PeopleSearchInput}
        listItemComponent={UserModalItem}
        lastElementRef={handleLastElementRef()}
        onChange={handleChangeSelectedUsers}
      />
    </React.Fragment>
  );
};

export default AddPeopleToCall;
