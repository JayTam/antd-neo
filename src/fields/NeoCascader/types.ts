import type { NeoFiledRequestFieldPropsType } from 'antd-neo/hooks/useFieldRequest/types';
import type { CascaderProps as AntCascaderProps } from 'antd';
import type { BaseOptionType, CascaderRef, DefaultOptionType } from 'antd/es/cascader';
import type { PropsWithChildren, ReactElement, Ref } from 'react';
import type { NeoFieldBasePropsWithRequest } from '../../components/NeoField/types';

export type CascaderProps<DataNodeType extends DefaultOptionType = DefaultOptionType> = Omit<
  AntCascaderProps<DataNodeType>,
  'value' | 'defaultValue' | 'onChange'
> & {
  value?: any;
  defaultValue?: any;
  onChange?: (value: any, options: DataNodeType[] | DataNodeType[][]) => void;
  enableFullValueInitializer?: boolean;
  initialLoading?: boolean;
  loadChildrenData?: (data: any) => Promise<any>;
} & NeoFiledRequestFieldPropsType;

export type NeoCascaderProps<DataNodeType extends DefaultOptionType = DefaultOptionType> =
  NeoFieldBasePropsWithRequest<CascaderProps<DataNodeType>>;

export type NeoCascaderRef = Ref<CascaderRef>;

export type NeoCascaderComponentType = <
  OptionType extends DefaultOptionType | BaseOptionType = DefaultOptionType,
>(
  props: PropsWithChildren<NeoCascaderProps<OptionType>> & React.RefAttributes<CascaderRef>,
) => ReactElement;
