import type { ReactNode, ComponentType } from 'react';
import type { TModalListItem, IModalListItemProps } from './ModalListItem';
import type { TOnChangeSearch, IModalSearchInputProps } from './ModalSearchInput';

export type { TModalListItem, IModalListItemProps, TOnChangeSearch, IModalSearchInputProps };

export type TLastElementRef = (node: Element | null) => void;
export type TOnChange = (values: TModalListItem | TModalListItem[] | null) => void;
export type TOnSearch = (value: string) => void;
export type TOnItemSelect = (item: TModalListItem) => void;
export type TIsActiveItem = (id: number) => boolean | number;

export interface IModalButtonComponentProps {
  loading: boolean;
  disabled: boolean;
  onClick: (values?: any) => void;
  children?: ReactNode;
}

export interface IModalCommonProps {
  items?: TModalListItem[];
  isLoading?: boolean;
  isSearching?: boolean;
  searchPlaceholder?: string;
  searchInputComponent?: ReactNode | ComponentType<IModalSearchInputProps>;
  listItemComponent?: ReactNode | ComponentType<IModalListItemProps>;
  lastElementRef?: TLastElementRef;
}

export interface IModalCommonExtProps {
  selectedItems?: TModalListItem[];
  multiSelect?: boolean;
  onChange?: TOnChange;
}

export interface IModalSearchExtProps {
  searchDefault?: string;
  onSearch?: TOnSearch;
}

export interface IModalBaseProps extends IModalCommonProps, IModalCommonExtProps, IModalSearchExtProps {}

export interface IModalContentProps extends IModalCommonProps {
  height?: string;
  searchValue: string;
  isActiveItem: TIsActiveItem;
  onItemSelect: TOnItemSelect;
  onChangeSearch: TOnChangeSearch;
}

export interface IModalWindowProps extends IModalBaseProps {
  open: boolean;
  title: string | ReactNode;
  isCustom?: boolean;
  isSaving?: boolean;
  destroyOnClose?: boolean;
  contentHeight?: string;
  children?: ReactNode;
  buttonComponent?: ReactNode | ComponentType<IModalButtonComponentProps>;
  buttonTitle?: string;
  onOk?: (values: any) => void;
  onCancel?: (values?: any) => void;
}
