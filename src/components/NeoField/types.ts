import type { NeoFormColumnType } from 'antd-neo';
import type { FormInstance, FormItemProps, GetProp } from 'antd';
import type { Typography } from 'antd';
import type { ComponentType, CSSProperties, ReactElement, ReactNode } from 'react';
import type { NeoFiledRequestColumnType } from '../../hooks/useFieldRequest/types';

import type { CopyConfig, EditConfig, NeoFormProps } from '../NeoForm/types';
import type {
  ComponentsMap,
  InnerComponentMap,
  LazyComponentMap,
  ListComponentMap,
  SelectComponentMap,
} from './config';

type TextEllipsis = GetProp<typeof Typography.Text, 'ellipsis'>;

type ModeType = NeoFormProps['mode'];

/** 通用的 fieldProps 属性 */
type CommonFieldPropsType = {
  /** NeoField 通用属性，在 field 之前渲染一个节点 */
  preRender?: ReactNode;
  /** NeoField 通用属性，在 field 之后渲染一个节点 */
  suffixRender?: ReactNode;
  /** NeoField 通用属性，field 与 preRender 之间的间隔，默认 8px  */
  preGap?: string | number;
  /** NeoField 通用属性，field 与 suffixRender 之间的间隔，默认 8px  */
  suffixGap?: string | number;
  /** NeoField 通用属性，在 field 之前渲染的节点样式  */
  preStyle?: CSSProperties;
  /** NeoField 通用属性，在 field 之后渲染的节点样式  */
  suffixStyle?: CSSProperties;
};

/**
 * 字段组件的基础的属性
 */
export type NeoFieldBaseProps<Props> = {
  /** 放置到组件上 props */
  fieldProps?: Props & CommonFieldPropsType;
  /** 组件的渲染模式类型 */
  mode?: ModeType;
  /** 自定义 read 模式 */
  fieldReadRender?: ((form: FormInstance) => ReactNode) | ReactNode;
  /** 自定义 edit 模式 */
  fieldRender?: ((form: FormInstance) => ReactNode) | ReactNode;
};

/** 字段组件的基础的属性（带请求相关属性） */
export type NeoFieldBasePropsWithRequest<Props> = NeoFieldBaseProps<Props> &
  NeoFiledRequestColumnType;

/** 字段组件 */
export type NeoFieldBasePropsWithGroup<Props> = Omit<
  NeoFormColumnType,
  'fieldProps' | 'formItemProps'
> & {
  fieldProps?: Props;
  children?: ReactNode;
  formItemProps?: FormItemProps;
};

/** 从React组件抽取组件props  */
type ExtractProps<T extends ComponentType<any>> = T extends ComponentType<infer P> ? P : never;

/** NeoField 合法的类型对象，剔除组件库内置类型和列表类型 */
type NeoFieldComponentsMap = Omit<ComponentsMap, keyof InnerComponentMap | keyof ListComponentMap> &
  LazyComponentMap;

/** 获取 */
type GetFieldPropsId<T> = T extends { id?: unknown } ? T['id'] : never;
type GetFieldPropsValue<T> = T extends { value?: unknown } ? T['value'] : never;
type GetFieldPropsOnChange<T> = T extends { onChange?: unknown } ? T['onChange'] : never;
type GetFieldPropsOnBlur<T> = T extends { onBlur?: unknown } ? T['onBlur'] : never;

/** NeoField 组件Props */
export type NeoFieldProps<VT extends keyof NeoFieldComponentsMap> = {
  /**
   * 字段标识，主要用于校验错误时滚动定位
   * FormItem 自动注入 id, value, onChange, onBlur，在 fieldProps 中也有这四个属性
   */
  id?: GetFieldPropsId<ExtractProps<NeoFieldComponentsMap[VT]>['fieldProps']>;
  /**
   * 字段值
   * FormItem 自动注入 id, value, onChange, onBlur，在 fieldProps 中也有这四个属性
   */
  value?: GetFieldPropsValue<ExtractProps<NeoFieldComponentsMap[VT]>['fieldProps']>;
  /**
   * 修改事件
   * FormItem 自动注入 id, value, onChange, onBlur，在 fieldProps 中也有这四个属性
   */
  onChange?: GetFieldPropsOnChange<ExtractProps<NeoFieldComponentsMap[VT]>['fieldProps']>;
  /**
   * 失焦事件
   * FormItem 自动注入 id, value, onChange, onBlur，在 fieldProps 中也有这四个属性
   */
  onBlur?: GetFieldPropsOnBlur<ExtractProps<NeoFieldComponentsMap[VT]>['fieldProps']>;
  /**
   * 模式，选择模式或者只读模式
   */
  mode?: ModeType;
  /**
   * 只读模式的编辑配置
   */
  editable?: boolean | EditConfig<any>;
  /**
   * 只读模式的复制配置
   */
  copyable?: boolean | CopyConfig;
  /**
   * 只读模式的省略配置，默认是开启的
   */
  ellipsis?: boolean | TextEllipsis;
  /**
   * 字段类型，每个类型都对应一个组件，例如：
   * valueType=text -> NeoInput
   * valueType=select -> NeoSelect
   * valueType=radio -> NeoRadio
   */
  valueType?: VT;
  /**
   * 字段具体配置
   */
  fieldProps?: ExtractProps<NeoFieldComponentsMap[VT]>['fieldProps'];
  /**
   * 字段的 ref
   */
  ref?: ExtractProps<NeoFieldComponentsMap[VT]>['ref'];
  /**
   * @deprecated 组件库内部使用属性，不要在项目中使用
   * 关闭只读模式下，可能会用到 NeoStatus 组件渲染，直接渲染纯文本
   */
  _disableStatus?: boolean;
} & (VT extends keyof Omit<SelectComponentMap, 'upload' | 'switch'>
  ? NeoFiledRequestColumnType
  : {});

/** NeoField 组件类型 */
export type NeoFieldComponentType = <VT extends keyof NeoFieldComponentsMap = 'text'>(
  props: NeoFieldProps<VT>,
) => ReactElement;

export type NeoFieldExtendComponentType<VT extends keyof NeoFieldComponentsMap = 'text'> = (
  props: NeoFieldProps<VT>,
) => ReactElement;
