import type { NeoTableSearchType } from 'antd-neo/components/NeoTable/types';
import type { ReactNode } from 'react';
import type { NeoFormColumns, NeoFormProps } from '../../types';

export type NeoQueryFormProps<P, R, D> = NeoFormProps<P, R, D> & {
  /** 隐藏渲染的表单项 */
  hiddenColumns?: NeoFormColumns<D>;
  /** 是否校验 SelectQuery 中的表单项 */
  isValidateForm?: boolean;
  onSearch?: () => void;
  searchConfig?: NeoTableSearchType<P, R, D>;
  /** urlState 的表单初始值，主要用于 SelectQuery 初始化选有值项 */
  mountInitialValues?: NeoFormProps<P, R, D>['initialValues'];
  /** 默认合并输入框 */
  defaultMergeInput?: boolean;
  /** 扩展多个节点 */
  extraNodeList?: ReactNode[];
  /** extraNodeList 的节点是否需要隐藏 */
  extraNodeHiddenList?: boolean[];
};
