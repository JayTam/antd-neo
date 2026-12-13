import type { GetRef, InputNumber, InputNumberProps } from 'antd';
import type { NeoFieldBaseProps } from '../../components/NeoField/types';

export type DigitProps = InputNumberProps<any> & { onSearch?: (value: any) => void };

export type NeoDigitProps = NeoFieldBaseProps<DigitProps>;

export interface NeoDigitRef extends GetRef<typeof InputNumber> {}
