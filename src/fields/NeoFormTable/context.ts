import { createContext, useContext } from 'react';
import type { NeoFormTableContextType } from './types';

export const NeoFormTableContext = createContext<NeoFormTableContextType>({});

export function useNeoFormTableContext() {
  return useContext(NeoFormTableContext);
}
