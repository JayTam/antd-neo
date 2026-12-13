import type { NeoTableProps } from 'antd-neo';
import type { NeoSearchFormProps } from 'antd-neo/components/NeoForm/forms/NeoSearchForm/types';
import type { NeoTableFormExtraProps } from '../../types';

export type NeoTableSearchFormProps<P, R, D> = Omit<NeoSearchFormProps<P, R, D>, 'columns'> & {
  columns?: NeoTableProps<P, R, D>['columns'];
  extraProps?: NeoTableFormExtraProps<P, R, D>;
};
