import type { DatePicker } from 'antd';
import type { ComponentProps, Ref } from 'react';
import type { NeoFieldBaseProps } from '../../components/NeoField/types';

export type NeoDateRangeProps = NeoFieldBaseProps<ComponentProps<typeof DatePicker.RangePicker>>;

export type NeoDateRangeRef = Ref<any>;
