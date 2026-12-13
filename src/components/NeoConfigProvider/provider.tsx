import { useUnmount } from 'ahooks';
import { App, ConfigProvider, message, notification } from 'antd';
import LocalForage from 'localforage';
import { forOwn } from 'lodash-es';
import { createContext, useContext } from 'react';

import { antdNeoTheme } from '../../design/antdTheme';
import { defaultLocaleData, LocaleContext } from '../../locale';
import { Provider as NiceModalProvider } from '../NiceModal';
import useSentry from './hooks/useSentry';
import useStore, { DB_NAME } from './hooks/useStore';
import type { NeoConfigContextType, NeoConfigProviderProps } from './types';

/**
 * NeoConfigProvider 默认值
 */
export const defaultContextValue: NeoConfigContextType = {
  resourceApiVersion: 'v1',
  store: LocalForage.createInstance({ name: DB_NAME }),
  prefixCls: 'ant',
  theme: antdNeoTheme,
  withApp: true,
};

export const NeoConfigContext = createContext<NeoConfigContextType>(defaultContextValue);

/**
 * 修改默认值
 */
export const setConfig = (config: Omit<NeoConfigProviderProps, 'children'>) => {
  forOwn(config, (value, key) => {
    // @ts-ignore
    defaultContextValue[key] = value;
  });
};

/**
 * 通过 hooks 获取配置
 */
export const useConfig = () => {
  return useContext(NeoConfigContext);
};

const NeoConfigProvider = (props: NeoConfigProviderProps) => {
  const {
    sentryInfo = {},
    storeNameSpace = 'neo-space',
    children,
    locale,
    prefixCls = 'ant',
    theme = antdNeoTheme,
    withApp = true,
    ...restProps
  } = props;

  useSentry(sentryInfo);

  const store = useStore(storeNameSpace);

  // 切换微应用，销毁提示组件
  useUnmount(() => {
    notification.destroy();
    message.destroy();
  });

  const contextValue: NeoConfigContextType = {
    ...restProps,
    store,
    storeNameSpace,
    sentryInfo,
    prefixCls,
    theme,
    withApp,
  };

  let content = <NiceModalProvider>{children}</NiceModalProvider>;
  if (withApp) {
    content = <App>{content}</App>;
  }

  return (
    <NeoConfigContext.Provider value={contextValue}>
      <LocaleContext.Provider value={locale || defaultLocaleData}>
        <ConfigProvider
          prefixCls={prefixCls}
          theme={theme as any}
          // antd6 去掉 Tag 默认 marginInlineEnd；保留 2.x 间距以免业务布局塌陷
          tag={{ styles: { root: { marginInlineEnd: 8 } } }}
        >
          {content}
        </ConfigProvider>
      </LocaleContext.Provider>
    </NeoConfigContext.Provider>
  );
};

export default NeoConfigProvider;
