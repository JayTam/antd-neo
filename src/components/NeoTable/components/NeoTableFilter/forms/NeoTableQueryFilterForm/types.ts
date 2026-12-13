import type { NeoFormProps, NeoTableProps } from 'antd-neo';
import type { NeoTableFormExtraProps } from '../../types';

export type NeoTableQueryFilterFormProps<P, R, D> = Omit<NeoFormProps<P, R, D>, 'columns'> & {
  columns?: NeoTableProps<P, R, D>['columns'];
  extraProps?: NeoTableFormExtraProps<P, R, D>;
  /** 默认是否合并输入框 */
  defaultMergeInput?: boolean;
};
