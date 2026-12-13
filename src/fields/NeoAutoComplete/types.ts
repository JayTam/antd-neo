import type { NeoFieldBasePropsWithRequest } from 'antd-neo/components/NeoField/types';
import type { AutoCompleteProps as AntAutoCompleteProps } from 'antd';
import type { Ref } from 'react';

type AutoCompleteProps = AntAutoCompleteProps & { loading?: boolean };

export type NeoAutoCompleteProps = NeoFieldBasePropsWithRequest<AutoCompleteProps>;

export type NeoAutoCompleteRef = Ref<HTMLDivElement>;
