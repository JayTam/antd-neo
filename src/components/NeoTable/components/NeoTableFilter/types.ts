import type { NeoFormProps } from 'antd-neo';
import type { NeoTableProps, NeoTableSearchType } from '../../types';

export type NeoTableFilterProps<P, R, D> = NeoFormProps<P, R, D> & {
  tableProps: NeoTableProps<P, R, D>;
  formExtraProps?: Omit<NeoTableFormExtraProps<P, R, D>, 'searchConfig'> & {
    searchConfig?: NeoTableProps<P, R, D>['search'];
  };
  onClear?: NeoTableProps<P, R, D>['onClear'];
};

/** 表格筛选表单额外属性 */
export type NeoTableFormExtraProps<P, R, D> = {
  /** 初始化挂载的时候，表单初始值 */
  mountInitialValues?: NeoFormProps<P, R, D>['initialValues'];
  /** 筛选表单的配置 */
  searchConfig?: NeoTableSearchType<P, R, D>;
  /** 正在筛选的数量 */
  // filterNum?: number;
  /** 筛选查询参数 */
  query?: Record<string, any>;
  /** 提交 loading  */
  submitLoading?: boolean;
};
