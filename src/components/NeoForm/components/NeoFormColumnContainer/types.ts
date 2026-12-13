import type { ReactNode } from 'react';
import type { NeoFormProps } from '../../types';

export type NeoFormColumnContainerProps<P, R, D> = Omit<NeoFormProps<P, R, D>, 'children'> & {
  children: (columns?: NeoFormProps<P, R, D>['columns']) => ReactNode;
};
