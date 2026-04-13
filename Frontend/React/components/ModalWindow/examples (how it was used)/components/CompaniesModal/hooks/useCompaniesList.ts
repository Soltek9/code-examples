import { useState, useEffect } from 'react';
import { useFetchCompaniesBySearch } from 'modules/Companies/hooks';
import { TModalListItem } from 'components/common/Modal';
import { useDebounce } from 'hooks';

const useCompaniesList = (
  open: boolean,
  includedCompanies: (string | number)[] = []
) => {
  const [companiesList, setCompaniesList] = useState<TModalListItem[]>([]);
  const [reloadTrigger, setReloadTrigger] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const debouncedSearch = useDebounce(searchQuery, 400);

  const {
    isLoading,
    allCompanies,
    total,
    lastElementRef,
  } = useFetchCompaniesBySearch(debouncedSearch, { reload: reloadTrigger });

  useEffect(() => {
    const companiesList: TModalListItem[] = allCompanies.map(
      (company: any) => ({
        id: company?.id ? company?.id : '',
        name: company?.name ? company?.name : '',
        img: '',
      })
    ).filter(({ id, name }: TModalListItem) => (id && name && !includedCompanies.includes(id)));
    setCompaniesList([...companiesList]);
  }, [allCompanies, includedCompanies]);

  useEffect(() => {
    if (open) {
      setReloadTrigger((prev: number) => prev + 1);
    } else {
      setCompaniesList([]);
    }
  }, [open]);

  return {
    isLoading,
    companiesList,
    total,
    setSearchQuery,
    lastElementRef,
  };
};

export default useCompaniesList;
