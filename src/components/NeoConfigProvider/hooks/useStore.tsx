import LocalForage from 'localforage';
import { useMemo } from 'react';

// 保持历史值 'ms'：改名会导致用户已持久化的列设置等本地数据丢失
export const DB_NAME = 'ms';

function useStore(nameSpace?: string) {
  const localforage = useMemo(
    () => LocalForage.createInstance({ name: DB_NAME, storeName: nameSpace }),
    [nameSpace],
  );

  return localforage;
}

export default useStore;
