import { useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { AppDispatch } from 'store';
import { useFetchBlocked } from 'hooks';
import { setUserUnblock } from 'store/slices/blockedUsers';
import { TModalListItem } from 'components/common/Modal';
import routes from 'modules/Profile/routing/routes';
import type { TBlockedUser } from 'store/slices/blockedUsers';
import { CommonUtils } from 'utils';

const useBlockedUsers = () => {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();

  const [blockedUsersList, setBlockedUsersList] = useState<TModalListItem[]>([]);
  const [reloadTrigger, setReloadTrigger] = useState<number>(0);

  const {
    isLoading,
    users: blockedUsers,
    total,
    lastElementRef,
  } = useFetchBlocked({ reload: reloadTrigger });

  useEffect(() => {
    if (location.pathname === routes.root) {
      setReloadTrigger((prev) => prev + 1);
    }
  }, [location.pathname]);

  const handleUnblock = useCallback(
    async (users: number[], callback?: Callback) => {
      const unblockProcess = () => {
        const promises = users.map((id) => dispatch(setUserUnblock(id)));
        return Promise.all(promises);
      };
      await unblockProcess().then(() => {
        setReloadTrigger((prev) => prev + 1);
      }).then(() => {
        callback?.();
      });
    },
    [dispatch]
  );

  useEffect(() => {
    if (blockedUsers.length > 0) {
      const blockedList: TModalListItem[] = blockedUsers.map(
        ({ blockedUser: { id, firstName, lastName } }: TBlockedUser) => ({
          id: Number(id),
          name: CommonUtils.userFullName(firstName || null, lastName || null),
          img: '',
        })
      );
      setBlockedUsersList(blockedList);
    } else {
      setBlockedUsersList([]);
    }
  }, [blockedUsers]);

  return {
    isLoading,
    blockedUsersList,
    handleUnblock,
    total,
    lastElementRef,
  };
};

export default useBlockedUsers;
