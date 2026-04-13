import React, { useEffect } from 'react';
import { useModalContent } from '../hooks';
import ModalContent from '../ModalContent';
import type { IModalContentSingleProps } from './types';

const ModalContentSingle: React.FC<IModalContentSingleProps> = ({
  items = [],
  selectedItems = [],
  isLoading = false,
  isSearching = false,
  multiSelect = false,
  height = '',
  searchPlaceholder,
  searchDefault,
  searchInputComponent: SearchInputComponent,
  listItemComponent: ListItemComponent,
  lastElementRef,
  onChange,
  onSearch,
}) => {
  const {
    searchValue,
    selectedItem, setSelectedItem,
    multiSelectedItems, setMultiSelectedItems,
    filteredItems,
    isActiveItem,
    handleItemSelect, handleSearchInputChange,
  } = useModalContent({
    items,
    multiSelect,
    searchDefault,
    onChange,
    onSearch
  });

  useEffect(() => {
    if (selectedItems?.length) {
      if (multiSelect && !multiSelectedItems.length) {
        setMultiSelectedItems([...selectedItems]);
      } else if (!multiSelect && !selectedItem) {
        const [item] = selectedItems;
        setSelectedItem(item);
      }
    }
  }, [selectedItems]);

  return (
    <ModalContent
      items={filteredItems || []}
      height={height}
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
  );
};

export default ModalContentSingle;
