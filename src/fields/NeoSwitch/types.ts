import type { SwitchProps as AntSwitchProps, PopconfirmProps } from 'antd';
import type { Ref } from 'react';
import type { NeoFieldBaseProps } from '../../components/NeoField/types';

export type SwitchProps = AntSwitchProps & {
  value?: boolean;
  defaultValue?: boolean;
  request?: (params?: boolean) => Promise<any>;
  popconfirmProps?: PopconfirmProps;
};

export type NeoSwitchProps = NeoFieldBaseProps<SwitchProps>;

export type NeoSwitchRef = Ref<HTMLButtonElement>;

export type NeoSwitchContextType = {
  handleConfirm: () => void;
};
