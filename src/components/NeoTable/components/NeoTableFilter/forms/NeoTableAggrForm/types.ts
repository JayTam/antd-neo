import type { NeoTableProps } from 'antd-neo';
import type { NeoAggrFormProps } from 'antd-neo/components/NeoForm/forms/NeoAggrForm/types';
import type { ReactNode } from 'react';
import type { NeoTableFormExtraProps } from '../../types';

export type NeoTableAggrFormProps<P, R, D> = Omit<NeoAggrFormProps<P, R, D>, 'columns'> & {
  columns?: NeoTableProps<P, R, D>['columns'];
  extraProps?: NeoTableFormExtraProps<P, R, D> & {
    creatorRender?: ReactNode;
    toolRender?: ReactNode;
  };
  onClear?: () => void;
};
