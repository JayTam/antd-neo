import type { ComponentType } from 'react';
import InternalNeoModal, { setConfig, useConfig } from './provider';
import type { NeoConfigProviderProps } from './types';

type NeoConfigProviderComponent = ComponentType<NeoConfigProviderProps> & {
  useConfig: typeof useConfig;
  setConfig: typeof setConfig;
};

const NeoConfigProvider = InternalNeoModal as unknown as NeoConfigProviderComponent;

NeoConfigProvider.useConfig = useConfig;
NeoConfigProvider.setConfig = setConfig;

export { useConfig };

export default NeoConfigProvider;
