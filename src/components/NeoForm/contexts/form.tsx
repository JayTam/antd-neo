import React from 'react';

import type { NeoFormContextContextType } from '../types';

/** 表单的全局状态 */
export const NeoFormContext = React.createContext<NeoFormContextContextType>({
  openAllCollapse() {},
  closeAllCollapse() {},
  registCollapse() {},
});

export function useNeoFormContext() {
  return React.useContext(NeoFormContext);
}
