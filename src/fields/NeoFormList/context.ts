import { createContext, useContext } from 'react';
import type { NeoFormListContextType } from './types';
import { useNeoTableContext } from 'antd-neo/components/NeoTable/contexts/table';

export const NeoFormListContext = createContext<NeoFormListContextType>({
  loading: false,
  formItemProps: {},
  valuesNormal: false,
  inContext: false,
});

export function useNeoFormListContext() {
  return useContext(NeoFormListContext);
}

export function useInFormList() {
  const formListContext = useNeoFormListContext();
  const tableContext = useNeoTableContext();

  return {
    inFormList: formListContext.inContext || tableContext.inContext,
  };
}
