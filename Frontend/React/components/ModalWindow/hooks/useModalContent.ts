import { useEffect, useState } from 'react';
import { notification } from 'antd';
import useDebounce from 'hooks/useDebounce';
import type {
  TModalListItem,
  IModalBaseProps,
  TIsActiveItem,
  TOnItemSelect,
  TOnChangeSearch,
} from '../types';
import { SELECTED_ITEMS_LIMIT } from '../Modal';

const useModalContent = ({
  items = [],
  multiSelect = false,
  searchDefault,
  onChange,
  onSearch
}: IModalBaseProps) => {
  const [searchValue, setSearchValue] = useState('');
  const [selectedItem, setSelectedItem] = useState<TModalListItem | null>(null);
  const [multiSelectedItems, setMultiSelectedItems] = useState<TModalListItem[]>([]);
  const debouncedSearch = useDebounce(searchValue, 400);

  const filteredItems: TModalListItem[] = (typeof onSearch !== 'function')
    ? items?.filter((item) => item.name.toLowerCase().includes(searchValue.toLowerCase())) || []
    : items;

  const isActiveItem: TIsActiveItem = (id) => {
    if (multiSelect) {
        return !!multiSelectedItems.find((item: TModalListItem) => item.id === id);
    }
    return !!(id === selectedItem?.id);
  };

  const countSelectedItems = (): number => {
    if (multiSelect) {
        return multiSelectedItems?.length || 0;
      }
      return selectedItem ? 1 : 0;
    };

  const addItemToSelected = (item: TModalListItem): void => {
    const updateSelectedItems = [...multiSelectedItems, item];
    setMultiSelectedItems(updateSelectedItems);
  };

  const removeItemFromSelected = (id: number): number | void => {
    const index = multiSelectedItems.findIndex((item: TModalListItem) => item.id === id);
    if (index !== -1) {
      const updateSelectedItems = [...multiSelectedItems];
      const removed: TModalListItem[] = updateSelectedItems.splice(index, 1);
      setMultiSelectedItems([...updateSelectedItems]);
      return removed[0]?.id;
    }
  };

  const handleItemSelect: TOnItemSelect = (item) => {
    if (multiSelect) {
      if (countSelectedItems() > SELECTED_ITEMS_LIMIT) {
        notification.error({
          message: `${SELECTED_ITEMS_LIMIT} people max`,
          description: `You can't add more than ${SELECTED_ITEMS_LIMIT} people in one call`,
          duration: 4,
          placement: 'top',
        });
        return;
      }
  
      if (isActiveItem(item.id)) {
        removeItemFromSelected(item.id);
      } else {
        addItemToSelected(item);
      }
    } else {
      setSelectedItem(item);
    }
  };
  
  const handleChange = () => {
    if (multiSelect) {
      onChange?.(multiSelectedItems);
    } else {
      onChange?.(selectedItem);
    }
  };

  const resetSelected = () => {
    if (selectedItem?.id) {
      setSelectedItem(null);
    }
    if (multiSelectedItems?.length) {
      setMultiSelectedItems([]);
    }
  };

  const handleSearchInputChange: TOnChangeSearch = (event) => {
    const value = event?.target?.value || '';
    setSearchValue(value);
  };

  useEffect(() => {
    onSearch?.(debouncedSearch.trim());
  }, [debouncedSearch]);

  useEffect(() => {
    handleChange();
  }, [selectedItem, multiSelectedItems]);

  useEffect(() => {
    if (searchDefault && !searchValue) {
      setSearchValue(searchDefault);
    }
  }, [searchDefault]);

  return {
    searchValue, setSearchValue,
    selectedItem, setSelectedItem,
    multiSelectedItems, setMultiSelectedItems,
    filteredItems,
    isActiveItem, countSelectedItems,
    handleItemSelect, handleChange, handleSearchInputChange,
    resetSelected,
  }
}

export default useModalContent;
