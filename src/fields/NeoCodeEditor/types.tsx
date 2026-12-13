import type { Ref } from 'react';
import type { NeoFieldBaseProps } from '../../components/NeoField/types';
import type { MonacoEditorProps } from './Code/types';

export type CodeProps = MonacoEditorProps;

export type NeoCodeProps = NeoFieldBaseProps<CodeProps>;

export type NeoCodeRef = Ref<HTMLInputElement>;
