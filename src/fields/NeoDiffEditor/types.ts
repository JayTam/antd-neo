import type { Ref } from 'react';
import type { NeoFieldBaseProps } from '../../components/NeoField/types';
import type { MonacoDiffEditorProps } from './Diff/types';

export type NeoDiffEditorProps = NeoFieldBaseProps<MonacoDiffEditorProps>;

export type NeoDiffEditorRef = Ref<HTMLInputElement>;
