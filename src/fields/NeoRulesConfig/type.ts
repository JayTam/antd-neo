import type { NeoFormColumnType } from 'antd-neo';
import type { ComponentsMap, InnerComponentMap } from 'antd-neo/components/NeoField/config';
import type { RcFieldItem, RcRulesConfig } from './components/RulesConfig';
import type { NeoFieldBaseProps, NeoFieldProps } from 'antd-neo/components/NeoField/types';
import type { Ref } from 'react';

type InnerKeys = keyof InnerComponentMap;
// 前期类型只要基础NeoField类型,剔除复杂类型，后期测试在继续支持
export type RcValueType = keyof Omit<
  ComponentsMap,
  | InnerKeys
  | 'textArea'
  | 'search'
  | 'upload'
  | 'group'
  | 'collapse'
  | 'empty'
  | 'formList'
  | 'formTable'
>;

export type NeoRulesConfigRef = Ref<HTMLDivElement>;

export type NeoRulesConfigProps<D = any> = NeoFieldProps<any> &
  NeoFormColumnType<D> &
  NeoFieldBaseProps<RcRulesConfig> & {
    columns: RcFieldItem<D>[];
  };

export type rulesConfigFormColumns<D = any> = NeoFieldProps<any> &
  NeoFormColumnType<D> &
  NeoFieldBaseProps<RcRulesConfig> & { columns?: RcFieldItem<D>[] };

export type NeoJson =
  | string
  | number
  | boolean
  | null
  | { [key: string]: NeoJson | undefined }
  | NeoJson[];
