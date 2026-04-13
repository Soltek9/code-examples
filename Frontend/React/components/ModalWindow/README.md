# Navigation
- [ModalWindow component](#modalwindow-component)
  - [Examples](#examples)
  - [Interface IModalWindowProps](#interface-imodalwindowprops)
- [ModalContentSingle component](#modalcontentsingle-component)
  - [Examples](#examples-1)
  - [Interface IModalContentSingleProps](#interface-imodalcontentsingleprops)
- [Options](#options)
- [More examples](#more-examples)
  - [A modal with tabs and custom search, components, etc.](#a-modal-with-tabs-and-custom-search-components-etc)
  - [`searchInputComponent` or `onSearch`](#searchinputcomponent-or-onsearch)
    - [onSearch](#onsearch)
    - [searchInputComponent](#searchinputcomponent)
  - [A modal with tabs and full custom content, custom components, etc.](#a-modal-with-tabs-and-full-custom-content-custom-components-etc)
  - [A modal with custom CustomModalItem component](#a-modal-with-custom-custommodalitem-component)
  - [A standalone modal content component with tabs and full custom content, custom components, etc.](#a-standalone-modal-content-component-with-tabs-and-full-custom-content-custom-components-etc)
  - [How add or use pagination scroll in modal window](#how-add-or-use-pagination-scroll-in-modal-window)

# ModalWindow component
This modal component is based on the ANT Design Modal component. Its main purpose is to display a list.  It includes a search function and a selection of one or more items. It is possible to customize display and control elements. You can create both simple modal windows and more complex ones.

## Examples
How to use the **ModalWindow** component with properties and custom classes, styles and components

### Basic

```jsx
import Modal, { type TModalListItem } from 'components/common/Modal';

const [isOpen, setIsOpen] = useState(false);

const handleSelect = (item: TModalListItem) => {
  setSelectedItem(item);
  setIsOpen(false);
};

<Modal
  title={<div className="custom-modal-title">Modal title</div>}
  open={isModalOpen}
  items={itemsList as TModalListItem[]}
  selectedItems={selectedItems as TModalListItem[]}
  onOk={handleSelect}
  onCancel={() => setIsOpen(false)}
/>
```

### Basic with searching and multiselect

```jsx
import Modal, { TModalListItem } from 'components/common/Modal';

const [isOpen, setIsOpen] = useState(false);

const handleSelect = (items: TModalListItem[]) => {
  setSelectedItems(items);
  setIsOpen(false);
};

<Modal
  title={<div className="custom-modal-title">Modal title</div>}
  open={isModalOpen}
  isSearching
  multiSelect
  items={itemsList as TModalListItem[]}
  selectedItems={selectedItems as TModalListItem[]}
  onOk={handleSelect}
  onCancel={() => setIsOpen(false)}
/>
```

## Interface IModalWindowProps
Properties

```jsx
interface IModalWindowProps {
  open: boolean;
  title: string | ReactNode;
  items?: TModalListItem[];
  selectedItems?: TModalListItem[];
  multiSelect?: boolean;
  isLoading?: boolean;
  isCustom?: boolean;
  isSaving?: boolean;
  isSearching?: boolean;
  destroyOnClose?: boolean;
  searchPlaceholder?: string;
  searchDefault?: string;
  searchInputComponent?: ReactNode | ComponentType<IModalSearchInputProps>;
  listItemComponent?: ReactNode | ComponentType<IModalListItemProps>;
  lastElementRef?: TLastElementRef;
  contentHeight?: string;
  children?: ReactNode;
  buttonTitle?: string;
  buttonComponent?: ReactNode | ComponentType<IModalButtonComponentProps>;
  onOk?: (values: any) => void;
  onCancel?: (values?: any) => void;
  onChange?: TOnChange;
  onSearch?: TOnSearch;
}
```

# ModalContentSingle component
If you have or want to use yours own component with similar functionality, you can use the 'ModalContentSingle' component and add it to your component.

## Examples
How to use the **ModalContentSingle** component with properties and custom components

### Basic

```jsx
import ModalContentSingle from 'components/common/Modal/ModalContentSingle';
import type { TModalListItem } from 'components/common/Modal';

const { t } = useTranslation();

<ModalContentSingle
  items={itemsList as TModalListItem[]}
  selectedItems={selectedItems as TModalListItem[]}
  height="150px"
  isLoading={isLoading}
  multiSelect
  isSearching
  searchPlaceholder={t('screens.organizeCall.search')}
  searchInputComponent={CustomSearchInput}
  listItemComponent={CustomModalItem}
  lastElementRef={lastElementRef}
  onChange={handleChangeSelectedItems}
/>
```

## Interface IModalContentSingleProps
Properties

```jsx
interface IModalContentSingleProps {
  items?: TModalListItem[];
  selectedItems?: TModalListItem[];
  multiSelect?: boolean;
  isLoading?: boolean;
  isSearching?: boolean;
  height?: string;
  searchPlaceholder?: string;
  searchDefault?: string;
  searchInputComponent?: ReactNode | ComponentType<IModalSearchInputProps>;
  listItemComponent?: ReactNode | ComponentType<IModalListItemProps>;
  lastElementRef?: TLastElementRef;
  onChange?: TOnChange;
  onSearch?: TOnSearch;
}
```

# Options

| Property | Type | Default | Description |
| ------------ | -------------- | --------- | ----------------------------------- |
| **`open`** | boolean | false | Show or hide modal |
| **`title`** | string **or** ReactNode | '' | Title of Modal window |
| **`items?`** | TModalListItem[] | [] | Array of list items |
| **`selectedItems?`** | TModalListItem[] | [] | Array of selected list items |
| **`multiSelect?`** | boolean | false | Enables or disables multi-select mode |
| **`isLoading?`** | boolean | false | Show or hide loading content spinner |
| **`isSaving?`** | boolean | false | Show or hide button's loading spinner when data is saving |
| **`isCustom?`** | boolean | false | Enables or disables custom content mode |
| **`isSearching?`** | boolean | false | Enables or disables searching |
| **`destroyOnClose?`** | boolean | true | Whether to unmount child components on onClose |
| **`searchPlaceholder?`** | string | undefined | Set custom 'placeholder' for a search input |
| **`searchDefault?`** | string | undefined | Set default or previous search value |
| **`searchInputComponent?`** | ReactNode **or** ComponentType< IModalSearchInputProps> | undefined | Replaces the default search component with a custom component |
| **`listItemComponent?`** | ReactNode **or** ComponentType< IModalListItemProps> | undefined | Replaces the default list item component with a custom component |
| **`lastElementRef?`** | TLastElementRef | undefined | If you use scroll and hook 'useInfiniteScroll' |
| **`height?`** | string | '' | Set 'max-height' for modal content (prop use in ModalContentSingle) |
| **`contentHeight?`** | string | '' | Set 'max-height' for modal content (prop use in ModalWindow) |
| **`buttonTitle?`** | string | undefined | Set custom 'title' for 'Ok' button |
| **`buttonComponent?`** | ReactNode **or** ComponentType< IModalButtonComponentProps> | undefined | Replaces the default 'Ok' button component with a custom component |
| **`children?`** | ReactNode | undefined | Common props.children. You can add custom content above modal content. For example, alerts, descriptions, tabs, etc. |
| **`onOk?`** | (values: TModalListItem **or** TModalListItem[]) => void | undefined | Callback of "Ok" button |
| **`onCancel?`** | () => void | undefined | Callback of "Cancel" button |
| **`onChange?`** | TOnChange | undefined | Callback for select item event |
| **`onSearch?`** | TOnSearch | undefined | Callback for search handler event and getting 'search query' if you use custom search query |

# More examples
How to use the **ModalWindow** component with properties and custom classes, styles and components

## A modal with tabs and custom search, components, etc.

```jsx
import { Segmented } from 'antd';
import Modal, { type TModalListItem } from 'components/common/Modal';
import UserModalItem from 'components/common/UserList/UserModalItem';
import PeopleSearchInput from './PeopleSearchInput';

const { t } = useTranslation();

const {
  activeTab,
  isLoading,
  usersList,
  tabs,
  handleTabChange,
  lastElementRef,
} = useSomeNecessaryLogicAndCodeHere({ visible: open });

const handleOk = (items: TModalListItem[]) => { ... };
const handleCancel = () => { ... };

<Modal
  title={<div className="custom-modal-title">Modal title</div>}
  open={open}
  items={usersList as TModalListItem[]}
  multiSelect
  isSearching
  isLoading={isLoading}
  listItemComponent={UserModalItem}
  searchInputComponent={PeopleSearchInput}
  searchPlaceholder={t('screens.organizeCall.search')}
  lastElementRef={lastElementRef}
  onOk={handleOk}
  onCancel={handleCancel}
>
  <div>
    <Segmented
      block={false}
      value={activeTab}
      options={Object.keys(tabs).map((tabName, i) => ({ ... }))}
      onChange={(value) => handleTabChange(value.toString())}
    />
  </div>
</Modal>
```

## 'searchInputComponent' or 'onSearch'
If you are using a custom search component (prop 'searchInputComponent'), you should not use the 'onSearch' callback. Because you have full control over the search with 'searchInputComponent'. However, if you only want to have the search value for your query, using the 'onSearch' callback is enough.

### onSearch

```jsx
const handleSearch = (search: string) => {
  // Some yourself necessary logic and code here...
  // For example setSearchQuery(search) or await dispath(searchRequest(search)) or something else
};

<Modal
  items={itemsList as TModalListItem[]}
  selectedItems={selectedItems as TModalListItem[]}
  isLoading={isLoading}
  multiSelect
  isSearching
  onSearch={handleSearch}
/>
```

### searchInputComponent
The custom search component should use the 'IModalSearchInputProps' interface. But you can extend it and add some properties you need. If you will also use the 'onChange' method, you should use the 'TOnChangeSearch' type. The custom search component allows you to have more search logic than the search component included in the modal by default.

```jsx
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from 'store';
import type { IModalSearchInputProps, TOnChangeSearch } from 'components/common/Modal';

const CustomSearchInput: React.FC<IModalSearchInputProps> = ({
  placeholder = 'Search',
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { searchQuery } = useSelector(({ anySearchState }: RootState) => anySearchState);
  const [value, setValue] = useState(searchQuery);
  const debouncedSearch = useDebounce(value, 400);

  const inputPlaceholder: string = placeholder || 'Search';

  const handleChange: TOnChangeSearch = (event) => {
    const val = event?.target?.value || '';
    setValue(val);
  };

  useEffect(() => {
    if (searchQuery !== value) {
      setValue(searchQuery);
    }
  }, [searchQuery]);

  useEffect(() => {
    if (debouncedSearch.trim() !== searchQuery) {
      dispatch(setSearchQuery(debouncedSearch.trim()));
    }
  }, [debouncedSearch]);

  return (
    <Input
      placeholder={inputPlaceholder}
      value={value}
      onChange={handleChange}
    />
  );
};
```

## A modal with tabs and full custom content, custom components, etc.
The custom 'Ok' button component should use the 'IModalButtonComponentProps' interface. But you can extend it and add some properties you need.

```jsx
import { Segmented } from 'antd';
import type { Dayjs } from 'dayjs';
import Modal, { IModalButtonComponentProps, TModalListItem, TOnChange, } from 'components/common/Modal';
import AddPeopleToCall from 'components/common/AddPeopleToCallModal/AddPeopleToCall';
import Button from 'components/common/Buttons/Button';

interface IOrganizeCallButton {
  datetime: Dayjs | null;
}

const OrganizeCallButton: React.FC<IModalButtonComponentProps & IOrganizeCallButton> = (
  { datetime, loading, disabled, onClick, children }
) => {
  const { t } = useTranslation();

  const buttontitle = datetime
    ? t('buttons.organizeFor', { day: `${datetime.format(`${DATE_FORMAT} ${TIME_FORMAT}`)}` })
    : t('buttons.organizeCall');

  return (
    <Button variant="Brown" loading={loading} disabled={disabled} onClick={onClick}>
      {buttontitle} {!!children && children}
    </Button>
  );
};

const { t } = useTranslation();

const handleOk = (items: TModalListItem[]) => { ... };
const handleCancel = () => { ... };

// Some necessary logic and code here...

const onChangePeople = (items: TModalListItem[]) => { ... };

<Modal
  title={
    <div className="custom-modal-title">
      {value?.id ? t('screens.organizeCall.editCall') : t('screens.organizeCall.organizeCall')}
    </div>
  }
  open={open}
  isCustom
  buttonComponent={
    <OrganizeCallButton
      datetime={isSpecificTime ? dateTime : null}
      loading={isLoading}
      disabled={!users?.length}
      onClick={handleOk}
    />
  }
  onCancel={handleCancel}
>
  <div>
    <Segmented
      block={false}
      value={activeTab}
      options={Object.keys(tabs).map((tabKey, i) => ({ ... }))}
      onChange={(value) => handleTabChange(value.toString())}
    />
    <div>
      <Alert
        message={t('screens.organizeCall.schedule')}
        description={`${isSpecificTime ? t('screens.organizeCall.selectTimeConference') : t('screens.organizeCall.callInvitedPeopleInstantly')}`}
        type="info"
        closable={false}
      />
      <div>
        <div>
          {t('screens.organizeCall.invite', { count: countUsers() })}
        </div>
        <AddPeopleToCall
          visible={open}
          selectedItems={value?.users as TModalListItem[]}
          onChange={onChangePeople}
        />
      </div>
    </div>
  </div>
</Modal>
```

## A modal with custom CustomModalItem component
The custom 'listItemComponent' component should use the 'IModalListItemProps' interface. But you can extend it and add some properties you need.

```jsx
import type { IModalListItemProps } from 'components/common/Modal';

interface ICustomModalItemProps {
  isInitialItemsDisabled?: boolean;
}

const CustomModalItem: React.FC<IModalListItemProps & ICustomModalItemProps> = ({
  item,
  isActive,
  isLast,
  lastElementRef,
  isInitialItemsDisabled,
  onClick,
}) => {
  // Some necessary logic and code here...
};

const ListItemComponent = (props: IModalListItemProps) => (
  <CustomModalItem
    {...props}
    isInitialItemsDisabled={selectedItems.some(
      (selected) => selected.id === props.item.id
    )}
  />
);

<Modal
  title={<div className="custom-modal-title">Modal title</div>}
  open={open}
  items={usersList}
  selectedItems={selectedItems || []}
  multiSelect
  isSearching
  isLoading={isLoading}
  listItemComponent={ListItemComponent}
  onOk={handleOk}
  onCancel={handleCancel}
/>
```

## A standalone modal content component with tabs and full custom content, custom components, etc.

```jsx
import { Segmented } from 'antd';
import ModalContentSingle from 'components/common/Modal/ModalContentSingle';
import type { TModalListItem, TOnChange } from 'components/common/Modal';

const { t } = useTranslation();

const {
  activeTab,
  isLoading,
  itemsList,
  tabs,
  handleTabChange,
  lastElementRef,
  handleChangeSelectedItems,
} = useSomeNecessaryLogicAndCodeHere({ visible, onChange });

<React.Fragment>
  <div>
    <Segmented
      block={false}
      size="large"
      value={activeTab}
      options={Object.keys(tabs).map((tabName, i) => ({ ... }))}
      onChange={(value) => handleTabChange(value.toString())}
    />
  </div>
  <ModalContentSingle
    items={itemsList as TModalListItem[]}
    selectedItems={selectedItems as TModalListItem[]}
    isLoading={isLoading}
    multiSelect
    isSearching
    searchPlaceholder={t('screens.organizeCall.search')}
    searchInputComponent={CustomSearchInput}
    lastElementRef={lastElementRef}
    onChange={handleChangeSelectedItems}
  />
</React.Fragment>
```

## How add or use pagination scroll in modal window
You should use 'useInfiniteScroll' hook and set lastElementRef into modal component. For example:

```jsx
import { useEffect, useRef, useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from 'store';
import { useLazySelector, useInfiniteScroll } from 'hooks';

const useFetchItems = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { isLoading, items, page, total, error } = useLazySelector(({ itemsList }) => {
    const { isLoading, items, page, total, error } = itemsList;
    return {
      isLoading,
      items,
      page,
      total,
      error,
    };
  });

  const [pagination, setPagination] = useState({ limit: 10, page: 1 });

  const hasMore = users.length < total && Math.round(total / pagination.limit) >= page;

  // Load next page
  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      setPagination((prev) => ({ ...prev, page: page + 1 }));
    }
  }, [isLoading, hasMore]);

  const lastElementRef = useInfiniteScroll({ isLoading, hasMore, loadMore });

  // Pagination
  useEffect(() => {
    if (pagination.page && !isLoading && !error) {
      if (!items.length || page !== pagination.page) {
        dispatch(getItemsRequest(pagination));
      }
    }
  }, [pagination.page]);

  return {
    isLoading,
    items,
    page,
    total,
    error,
    lastElementRef,
  };
}

export default useFetchItems;

import Modal, { type TModalListItem } from 'components/common/Modal';
import useFetchItems from 'hooks';

const { t } = useTranslation();

const {
  isLoading,
  items,
  lastElementRef,
  // and others
} = useFetchItems();

const handleOk = (items: TModalListItem[]) => { ... };
const handleCancel = () => { ... };

<Modal
  title={<div className="custom-modal-title">Modal title</div>}
  open={open}
  items={items as TModalListItem[]}
  isLoading={isLoading}
  lastElementRef={lastElementRef}
  // and others
/>
```