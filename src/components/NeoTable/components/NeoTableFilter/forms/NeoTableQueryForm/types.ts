import type { NeoTableProps } from 'antd-neo';
import type { NeoQueryFormProps } from 'antd-neo/components/NeoForm/forms/NeoQueryForm/types';
import type { NeoTableFormExtraProps } from '../../types';

export type NeoTableQueryFormProps<P, R, D> = Omit<NeoQueryFormProps<P, R, D>, 'columns'> & {
  columns?: NeoTableProps<P, R, D>['columns'];
  extraProps?: NeoTableFormExtraProps<P, R, D>;
  /** 默认是否合并输入框 */
  defaultMergeInput?: boolean;
};
