import { createContext, useContext } from 'react';

import type { NeoPageContextType } from '../types';

export const NeoPageContext = createContext<NeoPageContextType>({
  inPage: false,
  refresh: () => {},
});

export const useNeoPage = () => {
  return useContext(NeoPageContext);
};
