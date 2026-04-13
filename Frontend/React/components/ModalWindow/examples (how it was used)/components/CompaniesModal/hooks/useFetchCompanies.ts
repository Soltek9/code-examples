import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from 'store';
import { useLazySelector } from 'hooks';
import { getAllCompanies } from 'modules/Companies/slices/companies';
import type { TCompaniesState, TCompaniesResult } from 'modules/Companies/slices/companies/types';
import type { TCompaniesQueryParams } from 'modules/Companies/api/types';
import { COMPANIES_DEFAULT_QUERY_PARAMS } from 'modules/Companies/constants/api';

interface IUseFetchSettings {
  skip?: boolean;
  reload?: number;
}

const useFetchCompanies = (settings: IUseFetchSettings = { skip: false }) => {
  const dispatch = useDispatch<AppDispatch>();
  const isInitialCall = useRef<boolean>(true);
  const [reloadTrigger, setReloadTrigger] = useState<number>(0);

  const {
    isLoading,
    result: companiesList,
    page,
    total,
    limit,
    error
  }: TCompaniesResult = useLazySelector(
    ({ companies }) => {
      const { allCompanies }: TCompaniesState = companies;
      return { ...allCompanies };
    }
  );

  const [pagination, setPagination] = useState<TCompaniesQueryParams>(
    COMPANIES_DEFAULT_QUERY_PARAMS
  );

  const setPage = (page: number) => {
    setPagination((prev: TCompaniesQueryParams) => ({ ...prev, page }));
    isInitialCall.current = true;
  };

  const setLimit = (limit: number) => {
    setPagination((prev: TCompaniesQueryParams) => ({ ...prev, limit }));
    isInitialCall.current = true;
  };

  const reloadPage = () => {
    setReloadTrigger((prev: number) => prev + 1);
  }

  useEffect(() => {
    if (!settings.skip && isInitialCall.current && pagination.page && !isLoading && !error) {
      isInitialCall.current = false;
      dispatch(getAllCompanies(pagination));
    }
  }, [pagination.page, pagination.limit, settings.skip]);

  useEffect(() => {
    const trigger: number = settings.reload || reloadTrigger;
    if (!settings.skip && (trigger && trigger > 0) && !isLoading && !error) {
      dispatch(getAllCompanies(pagination)).then(() => {
        isInitialCall.current = true;
      });
    }
  }, [settings.reload, reloadTrigger]);

  return {
    isLoading,
    companiesList,
    page,
    total,
    limit,
    error,
    pagination,
    setPage,
    setLimit,
    reloadPage,
  };
};

export default useFetchCompanies;
