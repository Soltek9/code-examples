import React from 'react';
import { useTranslation } from 'react-i18next';
import { Empty } from 'antd';
import Spinner from 'components/common/Spin/Spinner';
import ModalListItem from './ModalListItem';
import ModalSearchInput from './ModalSearchInput';
import type { IModalContentProps } from './types';
import styles from './Modal.module.scss';

const ModalContent: React.FC<IModalContentProps> = ({
  items = [],
  isLoading = false,
  isSearching = false,
  height,
  searchPlaceholder,
  searchValue,
  searchInputComponent: SearchInputComponent,
  listItemComponent: ListItemComponent,
  lastElementRef,
  isActiveItem,
  onItemSelect,
  onChangeSearch,
}) => {
  const { t } = useTranslation();

  return (
    <React.Fragment>
      {!!isSearching &&
        (!!SearchInputComponent ? (
          typeof SearchInputComponent === 'function' ? (
            <SearchInputComponent
              value={searchValue}
              placeholder={searchPlaceholder}
              onChange={onChangeSearch}
            />
          ) : (
            SearchInputComponent
          )
        ) : (
          <ModalSearchInput
            value={searchValue}
            placeholder={searchPlaceholder}
            onChange={onChangeSearch}
          />
        ))
      }

      <div className={styles.itemList} style={height ? { minHeight: height, maxHeight: height } : {}}>
        {!!items?.length && (
          <React.Fragment>
            {items.map((item, index) =>
              !!ListItemComponent ? (
                typeof ListItemComponent === 'function' ? (
                  <ListItemComponent
                    key={`${index}-${item.id}`}
                    item={item}
                    isActive={!!isActiveItem(item.id)}
                    isLast={!!(index === items.length - 1)}
                    lastElementRef={lastElementRef}
                    onClick={onItemSelect}
                  />
                ) : (
                  ListItemComponent
                )
              ) : (
                <ModalListItem
                  key={`${index}-${item.id}`}
                  item={item}
                  isActive={!!isActiveItem(item.id)}
                  isLast={!!(index === items.length - 1)}
                  lastElementRef={lastElementRef}
                  onClick={onItemSelect}
                />
              )
            )}
          </React.Fragment>
        )}

        {isLoading && (
          <div className={styles.spinnerWrap}>
            <Spinner />
          </div>
        )}

        {!!(!isLoading && items?.length === 0) && (
          <div className={styles.emptyWrap}>
            <Empty description={t('emptyLists.noData')} />
          </div>)}
      </div>
    </React.Fragment>
  );
};

export default ModalContent;
