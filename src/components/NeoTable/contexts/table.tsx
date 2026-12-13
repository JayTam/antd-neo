import { createContext, useContext } from 'react';

type NeoTableContextType = {
  inContext?: boolean;
  popupMountRef?: React.RefObject<HTMLDivElement>;
};

export const NeoTableContext = createContext<NeoTableContextType>({});

export function useNeoTableContext() {
  return useContext(NeoTableContext);
}
