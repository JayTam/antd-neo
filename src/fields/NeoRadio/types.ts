import type { NeoFiledRequestFieldPropsType } from 'antd-neo/hooks/useFieldRequest/types';
import type { RadioGroupProps as AntRadioGroupProps } from 'antd';
import type { DefaultOptionType } from 'antd/es/select';
import type { Ref } from 'react';
import type { NeoFieldBasePropsWithRequest } from '../../components/NeoField/types';

export type RadioProps = Omit<AntRadioGroupProps, 'onChange'> & {
  onChange?: (value: any, option: DefaultOptionType) => void;
  loading?: boolean;
} & NeoFiledRequestFieldPropsType;

export type NeoRadioProps = NeoFieldBasePropsWithRequest<RadioProps>;

export type NeoRadioRef = Ref<HTMLDivElement>;
