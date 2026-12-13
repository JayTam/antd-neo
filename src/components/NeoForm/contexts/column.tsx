import React, { useContext } from 'react';

import type { NeoFormColumnContextType } from '../types';

// 用于全局控制编辑模式
export const NeoFormColumnContext = React.createContext<NeoFormColumnContextType>({
  openColumnSet: () => {
    throw new Error(
      '[NeoForm]: 在使用 actionRef.openColumnSet 之前必须开启 columnSet.enable=true 配置',
    );
  },
});

/**
 * 获取当前项的编辑模式
 * @param column
 * @returns
 */
export const useNeoFormColumnContext = () => {
  return useContext(NeoFormColumnContext);
};
