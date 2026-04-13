import React, { useState, useEffect } from 'react';
import { Modal } from 'antd';
import Button from 'components/common/Buttons/Button';
import ModalContent from './ModalContent';
import ModalListItem from './ModalListItem';
import { useModalContent } from './hooks';
import type { IModalWindowProps } from './types';
import Close from 'assets/images/icons/Close.svg';
import styles from './Modal.module.scss';

export { ModalListItem };

export const SELECTED_ITEMS_LIMIT = 50;

const ModalWindow: React.FC<IModalWindowProps> = ({
  open = false,
  title = '',
  items,
  selectedItems = [],
  isCustom = false,
  isLoading = false,
  isSaving = false,
  isSearching = false,
  multiSelect = false,
  destroyOnClose = true,
  contentHeight = '',
  children,
  searchInputComponent: SearchInputComponent,
  listItemComponent: ListItemComponent,
  buttonComponent: ButtonComponent,
  buttonTitle,
  searchPlaceholder,
  searchDefault,
  lastElementRef,
  onOk,
  onCancel,
  onChange,
  onSearch,
}) => {
  const [isInitialized, setIsInitialized] = useState(false);

  const {
    searchValue, setSearchValue,
    selectedItem, setSelectedItem,
    multiSelectedItems, setMultiSelectedItems,
    filteredItems,
    isActiveItem, countSelectedItems,
    handleItemSelect, handleSearchInputChange,
    resetSelected,
  } = useModalContent({
    items,
    searchDefault,
    multiSelect,
    onChange,
    onSearch
  });

  const handleOk = () => {
    setSearchValue('');
    if (!multiSelect && selectedItem) {
      onOk?.(selectedItem);
    } else if (multiSelect && countSelectedItems()) {
      onOk?.(multiSelectedItems);
    }
  };

  const handleCancel = () => {
    resetSelected();
    setSearchValue('');
    onCancel?.();
    setIsInitialized(false);
  };

  useEffect(() => {
    if (open) {
      if (!isInitialized) {
        if (multiSelect && !multiSelectedItems.length) {
          setMultiSelectedItems([...selectedItems]);
        } else if (!multiSelect) {
          const [item] = selectedItems;
          if (!selectedItem || selectedItem?.id !== item?.id) {
            setSelectedItem(item);
          }
        }
        setIsInitialized(true);
      }
    } else {
      resetSelected();
      setIsInitialized(false);
    }
  }, [open]);

  return (
    <Modal
      title={title}
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      className={styles.modalContainer}
      footer={null}
      closeIcon={<img src={Close} alt="close-icon" />}
      destroyOnClose={destroyOnClose}
    >
      {children}

      {!isCustom && (
        <ModalContent
          items={filteredItems || []}
          height={contentHeight}
          isLoading={isLoading}
          isSearching={isSearching}
          searchPlaceholder={searchPlaceholder}
          searchValue={searchValue || ''}
          searchInputComponent={SearchInputComponent}
          listItemComponent={ListItemComponent}
          lastElementRef={lastElementRef}
          isActiveItem={isActiveItem}
          onItemSelect={handleItemSelect}
          onChangeSearch={handleSearchInputChange}
        />
      )}

      <div style={{ textAlign: 'right' }}>
        {!!ButtonComponent ? (
          typeof ButtonComponent === 'function' ? (
            <ButtonComponent loading={isSaving} disabled={!filteredItems?.length} onClick={handleOk}>
              {!!(multiSelect && countSelectedItems()) && ` (${countSelectedItems()})`}
            </ButtonComponent>
          ) : (
            ButtonComponent
          )
        ) : (
          <Button variant="Brown" loading={isSaving} disabled={!filteredItems?.length} onClick={handleOk}>
            {buttonTitle ? buttonTitle : 'Add'}
            {!!(multiSelect && countSelectedItems()) && ` (${countSelectedItems()})`}
          </Button>
        )}
      </div>
    </Modal>
  );
};

export default ModalWindow;
