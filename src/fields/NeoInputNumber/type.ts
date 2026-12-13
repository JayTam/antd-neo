import type { NeoFieldBaseProps } from 'antd-neo/components/NeoField/types';
import type { GetRef, InputNumber, InputNumberProps } from 'antd';
import type { Ref } from 'react';

export type NeoInputNumberProps = NeoFieldBaseProps<
  InputNumberProps & { onSearch?: (value: number) => void }
>;

export interface InputNumberRef extends GetRef<typeof InputNumber> {}
export type NeoInputNumberRef = Ref<InputNumberRef>;
