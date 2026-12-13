import type { GetProps, GetRef } from 'antd';
import type { Input } from 'antd';
import type { Ref } from 'react';
import type { NeoFieldBaseProps } from '../../components/NeoField/types';

type TextAreaProps = GetProps<typeof Input.TextArea>;
type TextAreaRef = GetRef<typeof Input.TextArea>;

export type NeoTextAreaProps = NeoFieldBaseProps<TextAreaProps>;

export type NeoTextAreaRef = Ref<TextAreaRef>;
