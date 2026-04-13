import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from 'store';
import { useFetchNearMeBySearch } from 'modules/NearYou/hooks';
import { useFetchRecentCallsBySearch } from 'modules/Recent/hooks';
import { useFetchContactsBySearch } from 'modules/Contacts/hooks';
import type { TModalListItem, TOnChange, TOnSearch, TLastElementRef } from 'components/common/Modal';
import type { IUser } from 'components/common/UserList/UserItem/UserItem';
import { CommonUtils } from 'utils';
import { setActiveTab } from '../slice';
import { NEARYOU_MODULE_NAME } from 'modules/NearYou/constants/api';
import { RECENT_MODULE_NAME } from 'modules/Recent/constants/api';
import { CONTACTS_MODULE_NAME } from 'modules/Contacts/constants/api';
import type { IContact } from 'modules/Contacts/slices/contacts/types';
import type { IAddPeopleToCallProps } from '../AddPeopleToCall';

type TTabs = {
  [key: string]: TModalListItem[];
};

type TTabsHandler = {
  search?: string;
  handleSearch?: TOnSearch;
  lastElementRef?: TLastElementRef;
} | null;

type TTabsHandlers = {
  [key: string]: TTabsHandler;
};

const mapUsersList = (user: IUser): TModalListItem => ({
  id: Number(user.id),
  name: CommonUtils.userFullName(user.firstName, user.lastName),
  img: user.photo?.link || '',
});

const useAddPeopleContent = ({ visible, onChange }: IAddPeopleToCallProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { activeTab, searchQuery } = useSelector(({ addPeopleToCall }: RootState) => addPeopleToCall);

  const elementRef = useRef<HTMLDivElement | null>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [usersList, setUsersList] = useState<Array<TModalListItem>>([]);
  const [selectedUsers, setSelectedUsers] = useState<TModalListItem | TModalListItem[] | null>([]);

  const {
    isNearMeLoading,
    nearMeUsers,
    lastElementNearMeRef,
  } = useFetchNearMeBySearch({
    skip: !!(NEARYOU_MODULE_NAME !== activeTab || !isVisible),
  });

  const {
    isRecentLoading,
    recentUsers,
    lastElementRecentRef,
  } = useFetchRecentCallsBySearch({
    skip: !!(RECENT_MODULE_NAME !== activeTab || !isVisible),
  });

  const {
    isContactsLoading,
    contactsUsers,
    lastElementContactsRef,
  } = useFetchContactsBySearch({
    skip: !!(CONTACTS_MODULE_NAME !== activeTab || !isVisible),
  });

  const tabs: TTabs = {
    [NEARYOU_MODULE_NAME]: nearMeUsers?.map(mapUsersList) || [],
    [RECENT_MODULE_NAME]: recentUsers?.length ? recentUsers : [],
    [CONTACTS_MODULE_NAME]: contactsUsers.map((user: IContact) => user.contact)?.map(mapUsersList) || [],
  };

  const tabsHandlers: TTabsHandlers = {
    [NEARYOU_MODULE_NAME]: {
      lastElementRef: lastElementNearMeRef,
    },
    [RECENT_MODULE_NAME]: {
      lastElementRef: lastElementRecentRef,
    },
    [CONTACTS_MODULE_NAME]: {
      lastElementRef: lastElementContactsRef,
    },
  };

  const isElementVisible = (element: HTMLElement): boolean => {
    if (!element) return false;
    const rect = element.getBoundingClientRect();
    return !!(rect.top > 0 && rect.left > 0);
  };

  const checkVisibility = () => {
    if (elementRef.current && isElementVisible(elementRef.current)) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const handleTabChange = (newTab: string) => {
    dispatch(setActiveTab(newTab));
  };

  const handleChangeSelectedUsers: TOnChange = (users) => {
    setSelectedUsers(users);
  };

  const handleLastElementRef: () => TLastElementRef | undefined = () =>
    tabsHandlers[activeTab]?.lastElementRef || undefined;

  useEffect(() => {
    setIsLoading(!!(isNearMeLoading || isRecentLoading || isContactsLoading));
  }, [isNearMeLoading, isRecentLoading, isContactsLoading]);

  useEffect(() => {
    checkVisibility();
    setUsersList(tabs[activeTab] || []);
  }, [activeTab, searchQuery, isLoading]);

  useEffect(() => {
    checkVisibility();
  }, [elementRef, activeTab, searchQuery, isLoading, visible]);

  useEffect(() => {
    onChange?.(selectedUsers);
  }, [selectedUsers]);

  return {
    elementRef,
    activeTab,
    isLoading,
    usersList,
    tabs,
    handleTabChange,
    handleLastElementRef,
    handleChangeSelectedUsers,
  };
};

export default useAddPeopleContent;
